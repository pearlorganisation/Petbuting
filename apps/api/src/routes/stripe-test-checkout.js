import crypto from 'node:crypto';
import Stripe from 'stripe';
import { isIntegrationConfigured, respondNotConfigured } from '../utils/integrationConfig.js';
import {
	pbFindOne,
	pbCreate,
	pbUpdate,
	pbList,
	pbDeleteByFilter,
	escapeFilterValue,
} from '../utils/pbAdmin.js';
import { getStripeKeyMode } from '../utils/stripeKeyMode.js';

// Isolated, TEST-ONLY direct Stripe Checkout session creator.
//
// PER-ITEM PERSONALISATION MAPPING (replaces email-based matching):
// Before creating the Stripe Checkout Session, this route creates ONE distinct
// `test_order_items` record PER cart item. Each item record carries:
//   - the shared internal order ID            (order_ref)
//   - its own unique order-item ID            (order_item_id)
//   - its own unique personalisation record ID (personalisation_record_id)
//   - product id, variant, option selections, design
//   - pet name, engraving front/back, engraving instructions
//   - uploaded-photo references (per item)
//   - quantity, unit price, line total, allocated shipping charge
//   - customer name, email, phone, delivery details
//
// Every personalised cart item therefore keeps its own independent
// personalisation record and is NEVER matched by email alone. The three IDs
// (order_ref, order_item_ids, personalisation_record_ids) travel in the
// Checkout Session metadata AND the PaymentIntent metadata, and order_ref is
// used as client_reference_id.
//
// Validation: each cart item is validated for a product id, a positive
// quantity and a numeric unit price BEFORE any record or session is created.
// If any required item data is missing, checkout creation is rejected with a
// 422 — no unsafe partial order is created.
//
// This route is NOT linked from the public store. It uses Stripe test mode
// only, never touches live orders/emails, and sends no confirmation emails.
//
// Required Secrets (saved by the site owner, never in code):
//   STRIPE_SECRET_KEY        — a Stripe TEST-mode secret key (sk_test_… / rk_test_…)
//   STRIPE_WEBHOOK_SECRET    — the test endpoint's signing secret (whsec_…)
//   PB_SUPERUSER_EMAIL       — PocketBase admin email (to persist the snapshot)
//   PB_SUPERUSER_PASSWORD    — PocketBase admin password

const SHIPPING_AMOUNT_CENTS = 995; // A$9.95 flat-rate Australian shipping
const CURRENCY = 'aud';

function getStripe() {
	return new Stripe(process.env.STRIPE_SECRET_KEY);
}

function deriveIdempotencyKey(items, email) {
	const payload = JSON.stringify({
		items: (items || [])
			// .map((i) => ({
			// 	v: i.variant_id || i.id,
			// 	q: i.quantity,
			// 	cf: i.custom_fields || [],
			// }))
			// .sort((a, b) => String(a.v).localeCompare(String(b.v))),
			.map((i) => ({
	v: i.variant_id || i.id,
	q: i.quantity,
	cf: i.custom_fields || [],
	o: i.order_ref || '',
	p: i.pet_name || '',
	d: i.design || '',
}))
.sort((a, b) => String(a.v).localeCompare(String(b.v)) || String(a.o).localeCompare(String(b.o))),
		email: (email || '').trim().toLowerCase(),
	});
	return 'pb-test-' + crypto.createHash('sha256').update(payload).digest('hex').slice(0, 32);
}

function generateId(prefix) {
	const ts = Date.now().toString(36).toUpperCase();
	const rand = crypto.randomBytes(4).toString('hex').toUpperCase();
	return `${prefix}-${ts}${rand}`;
}

function generateOrderRef() {
	return generateId('PB-TEST');
}

function safeOrigin(value) {
	if (typeof value === 'string' && /^https?:\/\//.test(value)) {
		return value.replace(/\/$/, '');
	}
	return null;
}

// Allocate the flat shipping charge across all cart items so each item record
// carries its own allocated shipping charge. The sum always equals the total.
function allocateShipping(itemCount) {
	const n = Math.max(1, itemCount);
	const base = Math.floor(SHIPPING_AMOUNT_CENTS / n);
	const remainder = SHIPPING_AMOUNT_CENTS - base * n;
	const alloc = [];
	for (let i = 0; i < n; i++) {
		alloc.push(base + (i < remainder ? 1 : 0));
	}
	return alloc;
}

export default async (req, res) => {
	if (!isIntegrationConfigured('STRIPE_SECRET_KEY')) {
		return respondNotConfigured(res, {
			integration: 'Stripe test checkout',
			envKeys: 'STRIPE_SECRET_KEY',
		});
	}

	const keyMode = getStripeKeyMode();
	if (keyMode !== 'test') {
		return res.status(503).json({
			error:
				keyMode === 'live'
					? 'The configured STRIPE_SECRET_KEY is a LIVE key. The isolated test checkout requires a Stripe TEST-mode key (sk_test_…). Save a test-mode key and reload.'
					: 'The configured STRIPE_SECRET_KEY is not a recognised Stripe TEST-mode key. Save a Stripe test-mode key (sk_test_…) and reload.',
			key_mode: keyMode,
		});
	}

	const { items, customer, origin } = req.body || {};
	const { name, email, phone } = customer || {};

	if (!Array.isArray(items) || items.length === 0) {
		return res.status(422).json({ error: 'Cart is empty.' });
	}
	if (!name || !email) {
		return res.status(422).json({ error: 'Customer name and email are required.' });
	}

	const baseOrigin = safeOrigin(origin) || safeOrigin(req.headers.origin) || `https://${req.headers.host}`;
	if (!baseOrigin) {
		return res.status(422).json({ error: 'A valid site origin is required.' });
	}

	// Validate every cart item structurally BEFORE creating any record or
	// session. A missing product id, invalid quantity or non-numeric price
	// rejects the whole checkout rather than creating an unsafe partial order.
	for (let i = 0; i < items.length; i++) {
		const item = items[i];
		const productId = item.id || item.variant_id;
		if (!productId) {
			return res.status(422).json({
				error: `Cart item ${i + 1} is missing a product ID and cannot be ordered.`,
			});
		}
		const qty = Number(item.quantity);
		if (!Number.isFinite(qty) || qty < 1) {
			return res.status(422).json({
				error: `Cart item ${i + 1} has an invalid quantity.`,
			});
		}
		const price = Number(item.price_amount);
		if (!Number.isFinite(price) || price < 0) {
			return res.status(422).json({
				error: `Cart item ${i + 1} is missing a valid unit price.`,
			});
		}
	}

	const idempotencyKey = deriveIdempotencyKey(items, email);

	// Idempotency: if a test order with the same cart+email already exists and
	// has a checkout URL, reuse it and return its per-item IDs.
	let existing = null;
	try {
		existing = await pbFindOne(
			'test_orders',
			`idempotency_key = '${escapeFilterValue(idempotencyKey)}'`,
		);
	} catch (err) {
		throw new Error(`test_orders lookup failed: ${err.message}`);
	}

	if (existing && existing.checkout_url) {
		let existingItems = [];
		try {
			existingItems = await pbList(
				'test_order_items',
				`order_ref = '${escapeFilterValue(existing.order_ref)}'`,
				'created',
			);
		} catch (err) {
			throw new Error(`test_order_items lookup failed: ${err.message}`);
		}
		return res.json({
			checkout_url: existing.checkout_url,
			order_ref: existing.order_ref,
			order_item_ids: existingItems.map((it) => it.order_item_id),
			personalisation_record_ids: existingItems.map((it) => it.personalisation_record_id),
			reused: true,
		});
	}

	const orderRef = (existing && existing.order_ref) || generateOrderRef();

	// Retry safety: clear any stale per-item records for this order_ref left by a
	// previous partial attempt before recreating them.
	try {
		await pbDeleteByFilter(
			'test_order_items',
			`order_ref = '${escapeFilterValue(orderRef)}'`,
		);
	} catch (_) {
		// Non-fatal: stale records (if any) are supersited by the unique-ID
		// inserts below; a failure here does not block checkout.
	}

	const shippingAlloc = allocateShipping(items.length);
	const orderItemIds = [];
	const personalisationIds = [];
	const itemSnapshots = [];

	// Create ONE distinct order-item record per cart item, each with its own
	// unique order-item ID and personalisation record ID, BEFORE the Stripe
	// session is created.
	for (let i = 0; i < items.length; i++) {
		const item = items[i];
		const orderItemId = generateId('PB-TEST-ITEM');
		const personalisationRecordId = generateId('PB-TEST-PERS');
		const qty = Math.max(1, Number(item.quantity) || 1);
		const unitCents = Math.max(0, Math.round(Number(item.price_amount) || 0));
		const lineTotal = unitCents * qty;
		const shipCents = shippingAlloc[i];

		const customFields = Array.isArray(item.custom_fields) ? item.custom_fields : [];

		// Photo references: the current cart carries the product image only.
		// Uploaded customer photographs are NOT carried per cart item by the
		// current data source (see report). Any photo reference present on the
		// item is still preserved here so future cart data is captured.
		const photoRefs = [];
		if (item.image) {
			photoRefs.push({ kind: 'product_image', url: item.image });
		}
		if (Array.isArray(item.photo_refs)) {
			for (const pr of item.photo_refs) photoRefs.push(pr);
		}

		const personalisation = {
			product_id: item.id || '',
			variant_id: item.variant_id || item.id || '',
			title: item.title || item.name || '',
			variant_title: item.variant_title || '',
			design: item.design || '',
			custom_fields: customFields,
			pet_name: item.pet_name || '',
			engraving_front: item.engraving_front || '',
			engraving_back: item.engraving_back || '',
			engraving_instructions: item.engraving_instructions || '',
			instructions: item.instructions || '',
			image: item.image || '',
		};

		try {
			await pbCreate('test_order_items', {
				order_item_id: orderItemId,
				personalisation_record_id: personalisationRecordId,
				order_ref: orderRef,
				product_id: item.id || '',
				product_title: item.title || item.name || '',
				variant_id: item.variant_id || item.id || '',
				variant_title: item.variant_title || '',
				design: item.design || '',
				option_selections: customFields,
				pet_name: item.pet_name || '',
				engraving_front: item.engraving_front || '',
				engraving_back: item.engraving_back || '',
				engraving_instructions: item.engraving_instructions || '',
				photo_refs: photoRefs,
				product_image_url: item.image || '',
				personalisation,
				customer_instructions: item.instructions || '',
				quantity: qty,
				unit_price_cents: unitCents,
				line_total_cents: lineTotal,
				currency: item.currency || CURRENCY,
				shipping_method: 'Australian Shipping (tracked)',
				shipping_amount_cents: shipCents,
				customer_name: name.trim(),
				customer_email: email.trim(),
				customer_phone: phone || '',
				delivery_details: {},
				payment_status: 'pending_payment',
			});
		} catch (err) {
			throw new Error(
				`Failed to create order-item record for "${item.title || item.id}": ${err.message}`,
			);
		}

		orderItemIds.push(orderItemId);
		personalisationIds.push(personalisationRecordId);
		itemSnapshots.push({
			order_item_id: orderItemId,
			personalisation_record_id: personalisationRecordId,
			variant_id: item.variant_id || item.id,
			product_id: item.id,
			title: item.title || item.name || '',
			variant_title: item.variant_title || '',
			quantity: qty,
			price_amount: unitCents,
			currency: item.currency || CURRENCY,
			type: item.type || '',
			custom_fields: customFields,
			image: item.image || '',
		});
	}

	// Build Stripe line items from the cart snapshot.
	const lineItems = items.map((item) => ({
		quantity: Math.max(1, Number(item.quantity) || 1),
		price_data: {
			currency: CURRENCY,
			unit_amount: Math.max(0, Math.round(Number(item.price_amount) || 0)),
			product_data: {
				name: item.title || item.name || 'Pet Bunting Item',
				...(item.variant_title ? { description: item.variant_title } : {}),
				...(item.image ? { images: [item.image] } : {}),
			},
		},
	}));

	// Fixed Australian shipping as its own line item (A$9.95).
	lineItems.push({
		quantity: 1,
		price_data: {
			currency: CURRENCY,
			unit_amount: SHIPPING_AMOUNT_CENTS,
			product_data: {
				name: 'Australian Shipping (tracked)',
				description: 'Flat-rate tracked shipping within Australia',
			},
		},
	});

	const itemsTotal = items.reduce(
		(sum, item) =>
			sum +
			Math.round(Number(item.price_amount) || 0) * Math.max(1, Number(item.quantity) || 1),
		0,
	);
	const totalCents = itemsTotal + SHIPPING_AMOUNT_CENTS;

	const successUrl = `${baseOrigin}/test-checkout?status=success&ref=${encodeURIComponent(orderRef)}`;
	const cancelUrl = `${baseOrigin}/test-checkout?status=cancelled`;

	// All three IDs travel in the session metadata AND the PaymentIntent
	// metadata so the webhook can match the payment to the persisted per-item
	// records without relying on customer email. order_ref is also set as
	// client_reference_id.
	const metadata = {
		order_ref: orderRef,
		order_item_ids: orderItemIds.join(','),
		personalisation_record_ids: personalisationIds.join(','),
		item_count: String(orderItemIds.length),
		source: 'pet_bunting_test_checkout',
	};

	const session = await getStripe().checkout.sessions.create(
		{
			mode: 'payment',
			line_items: lineItems,
			client_reference_id: orderRef,
			metadata,
			payment_intent_data: { metadata },
			success_url: successUrl,
			cancel_url: cancelUrl,
			customer_email: email,
		},
		{ idempotencyKey },
	);

	// Persist / update the parent order snapshot, keyed by order_ref and linked
	// to the Stripe session by id.
	const orderData = {
		order_ref: orderRef,
		idempotency_key: idempotencyKey,
		personalisation_record_id: personalisationIds[0] || '',
		cart_snapshot: { items: itemSnapshots },
		customer_details: { name, email, phone: phone || '' },
		shipping: {
			method: 'Australian Shipping (tracked)',
			amount_cents: SHIPPING_AMOUNT_CENTS,
			currency: CURRENCY,
			allocated_per_item: shippingAlloc,
		},
		personalisation_refs: itemSnapshots.map((s) => ({
			order_item_id: s.order_item_id,
			personalisation_record_id: s.personalisation_record_id,
		})),
		photo_refs: itemSnapshots,
		stripe_session_id: session.id,
		stripe_payment_intent:
			typeof session.payment_intent === 'string' ? session.payment_intent : '',
		checkout_url: session.url,
		payment_status: 'pending_payment',
		amount_total: totalCents,
		currency: CURRENCY,
	};

	try {
		if (existing) {
			await pbUpdate('test_orders', existing.id, orderData);
		} else {
			await pbCreate('test_orders', orderData);
		}
	} catch (err) {
		throw new Error(`Failed to persist test order snapshot: ${err.message}`);
	}

	return res.json({
		checkout_url: session.url,
		order_ref: orderRef,
		order_item_ids: orderItemIds,
		personalisation_record_ids: personalisationIds,
	});
};
