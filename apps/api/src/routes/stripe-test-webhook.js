import Stripe from 'stripe';
import logger from '../utils/logger.js';
import { pbFindOne, pbUpdate, pbList, escapeFilterValue } from '../utils/pbAdmin.js';

// Isolated, TEST-ONLY Stripe webhook receiver.
//
// Endpoint: POST /hcgi/api/stripe/test-webhook
// Full URL: https://shop.petbunting.com/hcgi/api/stripe/test-webhook
//
// Separate from the live webhook at /hcgi/api/stripe/webhook (untouched).
// Configure this as the test-mode webhook endpoint in the Stripe dashboard so
// test events come here and never reach live order data.
//
// PER-ITEM ID-BASED MATCHING (replaces email-based matching):
// The webhook REQUIRES all three IDs carried in the session metadata:
//   - order_ref                       (also client_reference_id)
//   - order_item_ids                  (comma list, one per cart item)
//   - personalisation_record_ids      (comma list, one per cart item)
// It retrieves the parent test_orders record by order_ref, retrieves the
// per-item test_order_items records by order_ref, and verifies that EVERY
// stored item's order_item_id and personalisation_record_id appear in the
// metadata lists. Only then does it update the matching test order (and its
// item records). Customer email is NEVER used to match.
//
// Idempotency: a record already in the target state (or already Paid) is not
// updated again, so repeated Stripe deliveries cannot duplicate updates. No
// confirmation emails are ever sent by this test flow.

const STRIPE_TEST_WEBHOOK_SECRET = process.env.STRIPE_TEST_WEBHOOK_SECRET;

let stripeClient = null;
function getStripe() {
	if (!stripeClient) {
		stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_webhook_verify_only');
	}
	return stripeClient;
}

function parseIdList(value) {
	return String(value || '')
		.split(',')
		.map((s) => s.trim())
		.filter(Boolean);
}

export default async (req, res) => {
	const secret = STRIPE_TEST_WEBHOOK_SECRET;
	if (!secret) {
		logger.warn('Stripe test webhook received but signing secret is not configured');
		return res.status(503).json({ error: 'Webhook not configured' });
	}

	const signature = req.headers['stripe-signature'];
	if (!signature) {
		return res.status(400).json({ error: 'Missing stripe-signature header' });
	}

	let event;
	try {
		event = getStripe().webhooks.constructEvent(req.rawBody, signature, secret);
	} catch (err) {
		logger.warn(`Stripe test webhook signature verification failed: ${err.message}`);
		return res.status(400).json({ error: 'Invalid signature' });
	}

	const session = event.data && event.data.object;
	let targetStatus = null;

	switch (event.type) {
		case 'checkout.session.completed':
			targetStatus = session && session.payment_status === 'paid' ? 'paid' : null;
			break;
		case 'checkout.session.async_payment_succeeded':
			targetStatus = 'paid';
			break;
		case 'checkout.session.async_payment_failed':
			targetStatus = 'payment_failed';
			break;
		case 'checkout.session.expired':
			targetStatus = 'expired';
			break;
		default:
			return res.json({ received: true, ignored: event.type });
	}

	if (!targetStatus) {
		return res.json({ received: true, ignored: event.type });
	}

	// Require all three IDs from the session metadata.
	const orderRef = session && session.client_reference_id;
	const meta = (session && session.metadata) || {};
	const orderItemIds = parseIdList(meta.order_item_ids);
	const personalisationIds = parseIdList(meta.personalisation_record_ids);

	if (
		!orderRef ||
		orderItemIds.length === 0 ||
		personalisationIds.length === 0 ||
		orderItemIds.length !== personalisationIds.length
	) {
		logger.info(
			`test webhook ${event.type}: missing or mismatched IDs on session ${session && session.id}`,
		);
		return res.json({ received: true, linked: false, reason: 'missing_or_mismatched_ids' });
	}

	// Retrieve the parent test order by the internal order ID.
	let record;
	try {
		record = await pbFindOne(
			'test_orders',
			`order_ref = '${escapeFilterValue(orderRef)}'`,
		);
	} catch (err) {
		logger.warn(`test webhook: order lookup failed: ${err.message}`);
		return res.status(503).json({ error: 'lookup failed' });
	}

	if (!record) {
		logger.info(
			`test webhook ${event.type}: no test_orders record for order_ref ${orderRef}`,
		);
		return res.json({ received: true, linked: false, reason: 'order_not_found' });
	}

	if (
		targetStatus === 'paid' &&
		(session.amount_total !== record.amount_total ||
			String(session.currency || '').toLowerCase() !== String(record.currency || '').toLowerCase())
	) {
		logger.warn(`test webhook ${event.type}: amount/currency mismatch for order_ref ${orderRef}`);
		return res.json({ received: true, linked: false, reason: 'amount_mismatch' });
	}

	// Retrieve the per-item records by order_ref.
	let itemRecords = [];
	try {
		itemRecords = await pbList(
			'test_order_items',
			`order_ref = '${escapeFilterValue(orderRef)}'`,
			'created',
		);
	} catch (err) {
		logger.warn(`test webhook: item lookup failed: ${err.message}`);
		return res.status(503).json({ error: 'item lookup failed' });
	}

	if (itemRecords.length !== orderItemIds.length) {
		logger.warn(
			`test webhook ${event.type}: item count mismatch for order_ref ${orderRef} (stored ${itemRecords.length}, metadata ${orderItemIds.length})`,
		);
		return res.json({ received: true, linked: false, reason: 'item_count_mismatch' });
	}

	// Verify every stored item's order_item_id and personalisation_record_id
	// appear in the metadata lists. This guarantees the payment maps to the
	// exact per-item personalisation records created at checkout.
	const metaItemSet = new Set(orderItemIds);
	const metaPersSet = new Set(personalisationIds);
	for (const it of itemRecords) {
		if (!metaItemSet.has(it.order_item_id) || !metaPersSet.has(it.personalisation_record_id)) {
			logger.warn(
				`test webhook ${event.type}: ID verification failed for item ${it.order_item_id} (order_ref ${orderRef})`,
			);
			return res.json({ received: true, linked: false, reason: 'id_verification_failed' });
		}
	}

	// Idempotency: skip if already in the target state, and never regress a Paid
	// order back to failed/expired from a late duplicate event.
	if (record.payment_status === targetStatus) {
		return res.json({ received: true, linked: true, status: targetStatus, idempotent: true });
	}
	if (record.payment_status === 'paid' && targetStatus !== 'paid') {
		return res.json({ received: true, linked: true, status: 'paid', idempotent: true });
	}

	const patch = { payment_status: targetStatus };
	if (session.payment_intent && typeof session.payment_intent === 'string') {
		patch.stripe_payment_intent = session.payment_intent;
	}

	try {
		await pbUpdate('test_orders', record.id, patch);
	} catch (err) {
		logger.warn(`test webhook: order update failed: ${err.message}`);
		return res.status(503).json({ error: 'update failed' });
	}

	// Best-effort: mirror the payment status onto each per-item record so the
	// item ledger stays consistent with the parent order. Failures here do not
	// fail the webhook response.
	let itemsUpdated = 0;
	for (const it of itemRecords) {
		try {
			await pbUpdate('test_order_items', it.id, { payment_status: targetStatus });
			itemsUpdated += 1;
		} catch (err) {
			logger.warn(`test webhook: item ${it.order_item_id} update failed: ${err.message}`);
		}
	}

	// No confirmation emails in the test flow. Paid status is set ONLY after a
	// verified successful payment event with all three IDs confirmed.
	return res.json({
		received: true,
		linked: true,
		status: targetStatus,
		items_updated: itemsUpdated,
	});
};
