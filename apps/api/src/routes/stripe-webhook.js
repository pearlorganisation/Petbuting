import Stripe from 'stripe';
import logger from '../utils/logger.js';

// Stripe webhook receiver for Pet Bunting order payment verification.
//
// The actual Stripe Checkout Session is created by the Hostinger Online Store
// (initializeCheckout). This endpoint verifies the event signature with the
// STRIPE_WEBHOOK_SECRET, then — when the session carries `metadata.order_ref`
// linking it to a custom_orders / mug_orders personalisation record — marks that
// record's payment_status. The PocketBase after-update hook then sends the real,
// idempotent order confirmation email (see payment-confirmation.pb.js).
//
// Configuration required (saved as Secrets by the site owner — never in code):
//   STRIPE_WEBHOOK_SECRET  — signing secret from the Stripe dashboard webhook
//   PB_SUPERUSER_EMAIL      — PocketBase admin email (to update order records)
//   PB_SUPERUSER_PASSWORD    — PocketBase admin password
//
// The Stripe SDK key is only used to run local signature verification; no API
// calls are made from here, so a placeholder is fine when only verifying webhooks.

const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;
const PB_HOST = process.env.POCKETBASE_HOST || 'http://localhost:8090';
const PB_ADMIN_EMAIL = process.env.PB_SUPERUSER_EMAIL;
const PB_ADMIN_PASSWORD = process.env.PB_SUPERUSER_PASSWORD;

let stripeClient = null;
function getStripe() {
	if (!stripeClient) {
		// constructEvent performs local signature verification only; the key is not
		// used for any API call from this endpoint.
		stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_webhook_verify_only');
	}
	return stripeClient;
}

async function getPbAdminToken() {
	if (!PB_ADMIN_EMAIL || !PB_ADMIN_PASSWORD) {
		return null;
	}
	const resp = await fetch(`${PB_HOST}/api/collections/_superusers/auth-with-password`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ identity: PB_ADMIN_EMAIL, password: PB_ADMIN_PASSWORD }),
	});
	if (!resp.ok) {
		throw new Error(`pb admin auth failed: ${resp.status} ${resp.statusText}`);
	}
	const data = await resp.json();
	return data.token;
}

async function updateOrderPaymentStatus(orderRef, targetStatus) {
	let token;
	try {
		token = await getPbAdminToken();
	} catch (err) {
		return { ok: false, retry: true, reason: err.message };
	}
	if (!token) {
		return { ok: false, retry: true, reason: 'pb superuser credentials not configured' };
	}

	const filter = encodeURIComponent(`order_ref = "${orderRef}"`);

	for (const collection of ['custom_orders', 'mug_orders']) {
		try {
			const listResp = await fetch(
				`${PB_HOST}/api/collections/${collection}/records?filter=${filter}`,
				{ headers: { Authorization: token } },
			);
			if (!listResp.ok) {
				continue;
			}
			const listData = await listResp.json();
			const record = listData.items && listData.items[0];
			if (!record) {
				continue;
			}

			const patchResp = await fetch(
				`${PB_HOST}/api/collections/${collection}/records/${record.id}`,
				{
					method: 'PATCH',
					headers: { 'Content-Type': 'application/json', Authorization: token },
					body: JSON.stringify({ payment_status: targetStatus }),
				},
			);
			if (!patchResp.ok) {
				return { ok: false, retry: true, reason: `pb patch failed: ${patchResp.status} ${patchResp.statusText}` };
			}
			return { ok: true, collection, id: record.id };
		} catch (err) {
			logger.warn(`stripe webhook: pb update for ${collection} failed: ${err.message}`);
		}
	}

	return { ok: false, retry: false, reason: 'no matching order record' };
}

export default async (req, res) => {
	if (!STRIPE_WEBHOOK_SECRET) {
		logger.warn('Stripe webhook received but STRIPE_WEBHOOK_SECRET is not configured');
		// 503 so Stripe retries once the secret is saved.
		return res.status(503).json({ error: 'Webhook not configured' });
	}

	const signature = req.headers['stripe-signature'];
	if (!signature) {
		return res.status(400).json({ error: 'Missing stripe-signature header' });
	}

	let event;
	try {
		event = getStripe().webhooks.constructEvent(req.rawBody, signature, STRIPE_WEBHOOK_SECRET);
	} catch (err) {
		logger.warn(`Stripe webhook signature verification failed: ${err.message}`);
		return res.status(400).json({ error: 'Invalid signature' });
	}

	const session = event.data && event.data.object;
	let targetStatus = null;

	switch (event.type) {
		case 'checkout.session.completed':
			// Only confirm when the session is actually paid. Deferred / async methods
			// stay pending until the async_* event arrives.
			targetStatus = session && session.payment_status === 'paid' ? 'paid' : null;
			break;
		case 'checkout.session.async_payment_succeeded':
			targetStatus = 'paid';
			break;
		case 'checkout.session.async_payment_failed':
			targetStatus = 'payment_failed';
			break;
		case 'checkout.session.expired':
			// An expired session means the customer abandoned checkout.
			targetStatus = 'cancelled';
			break;
		default:
			// Acknowledge events we don't act on so Stripe does not retry.
			return res.json({ received: true, ignored: event.type });
	}

	if (!targetStatus) {
		return res.json({ received: true, ignored: event.type });
	}

	// Link the Stripe session back to a Pet Bunting personalisation record via the
	// order reference carried in the session metadata.
	const orderRef = session && session.metadata && session.metadata.order_ref;
	if (!orderRef) {
		logger.info(`Stripe webhook ${event.type}: no order_ref in session metadata; cannot link to a Pet Bunting order`);
		return res.json({ received: true, linked: false, reason: 'no order_ref metadata' });
	}

	const result = await updateOrderPaymentStatus(orderRef, targetStatus);
	if (!result.ok && result.retry) {
		// PB not reachable / not configured — ask Stripe to retry.
		return res.status(503).json({ error: result.reason });
	}

	return res.json({ received: true, linked: result.ok, status: targetStatus });
};
