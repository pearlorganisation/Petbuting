import Stripe from 'stripe';
import logger from '../utils/logger.js';
import { isIntegrationConfigured, respondNotConfigured } from '../utils/integrationConfig.js';
import { pbFindOne, pbUpdate, pbList, escapeFilterValue } from '../utils/pbAdmin.js';
import { getStripeKeyMode } from '../utils/stripeKeyMode.js';

// GET /stripe/test/verify?ref=PB-TEST-XXXX
//
// Server-side payment verification for the isolated TEST checkout.
// The success page must NOT trust the ?status=success URL. It calls this
// route, which asks Stripe directly (checkout.sessions.retrieve) whether the
// session linked to this order_ref is really paid, and whether the amount and
// currency match what we stored when the checkout was created.
//
// If Stripe says "paid" but the webhook has not updated PocketBase yet, this
// route syncs test_orders + test_order_items (idempotent), so the result does
// not depend on webhook timing.

const REF_PATTERN = /^PB-TEST-[A-Z0-9]+$/;

function getStripe() {
	return new Stripe(process.env.STRIPE_SECRET_KEY);
}

export default async (req, res) => {
	if (!isIntegrationConfigured('STRIPE_SECRET_KEY')) {
		return respondNotConfigured(res, {
			integration: 'Stripe test checkout',
			envKeys: 'STRIPE_SECRET_KEY',
		});
	}
	if (getStripeKeyMode() !== 'test') {
		return res.status(503).json({ error: 'Stripe key is not a test-mode key.' });
	}

	const ref = String(req.query.ref || '').trim();
	if (!REF_PATTERN.test(ref)) {
		return res.status(422).json({ verified: false, error: 'Invalid order reference.' });
	}

	let record;
	try {
		record = await pbFindOne('test_orders', `order_ref = '${escapeFilterValue(ref)}'`);
	} catch (err) {
		logger.warn(`test verify: order lookup failed: ${err.message}`);
		return res.status(503).json({ verified: false, error: 'Order lookup failed.' });
	}
	if (!record || !record.stripe_session_id) {
		return res.status(404).json({ verified: false, error: 'Order not found.' });
	}

	let session;
	try {
		session = await getStripe().checkout.sessions.retrieve(record.stripe_session_id);
	} catch (err) {
		logger.warn(`test verify: stripe retrieve failed: ${err.message}`);
		return res.status(502).json({ verified: false, error: 'Could not reach Stripe.' });
	}

	// The Stripe session must belong to THIS order.
	const sameOrder =
		session.client_reference_id === ref &&
		session.metadata &&
		session.metadata.order_ref === ref;

	// Amount + currency must match what we stored at checkout creation.
	const amountOk = session.amount_total === record.amount_total;
	const currencyOk =
		String(session.currency || '').toLowerCase() === String(record.currency || '').toLowerCase();

	const paidAtStripe = session.payment_status === 'paid';
	const verified = Boolean(sameOrder && amountOk && currencyOk && paidAtStripe);

	let dbStatus = record.payment_status;
	let synced = false;

	// Webhook may be late or missing: sync PocketBase from the verified Stripe state.
	if (verified && record.payment_status !== 'paid') {
		try {
			const patch = { payment_status: 'paid' };
			if (typeof session.payment_intent === 'string') {
				patch.stripe_payment_intent = session.payment_intent;
			}
			await pbUpdate('test_orders', record.id, patch);

			const items = await pbList(
				'test_order_items',
				`order_ref = '${escapeFilterValue(ref)}'`,
				'created',
			);
			for (const it of items) {
				try {
					await pbUpdate('test_order_items', it.id, { payment_status: 'paid' });
				} catch (err) {
					logger.warn(`test verify: item ${it.order_item_id} update failed: ${err.message}`);
				}
			}
			dbStatus = 'paid';
			synced = true;
		} catch (err) {
			logger.warn(`test verify: sync failed: ${err.message}`);
		}
	}

	if (paidAtStripe && !verified) {
		logger.warn(
			`test verify: MISMATCH for ${ref} (sameOrder=${sameOrder}, amountOk=${amountOk}, currencyOk=${currencyOk})`,
		);
	}

	return res.json({
		verified,
		order_ref: ref,
		stripe_payment_status: session.payment_status, // paid | unpaid | no_payment_required
		stripe_session_status: session.status, // open | complete | expired
		amount_total: session.amount_total,
		currency: session.currency,
		db_status: dbStatus,
		webhook_synced: synced,
	});
};