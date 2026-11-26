/// <reference path="../pb_data/types.d.ts" />

// Isolated TEST-ONLY order ledger for the direct Stripe Checkout test flow.
//
// This collection is completely separate from the live `custom_orders` and
// `mug_orders` personalisation collections and from the Hostinger Online Store
// orders. It exists ONLY to snapshot a test cart (with product variations,
// quantities, prices, the A$9.95 Australian shipping choice, customer
// details, uploaded-photo references and linked personalisation record
// references) alongside the internal order reference and Stripe session id, so
// the test webhook can mark a test order Paid/Failed/Cancelled/Expired without
// ever touching live data or triggering live confirmation emails.
//
// Every rule is null: only server-side superuser code (the Express test routes)
// can create/read/update these records. The public REST API cannot reach them.

migrate(
	(app) => {
		let collection;
		try {
			collection = app.findCollectionByNameOrId("test_orders");
		} catch (_) {
			collection = new Collection({
				type: "base",
				name: "test_orders",
				listRule: null,
				viewRule: null,
				createRule: null,
				updateRule: null,
				deleteRule: null,
				fields: [
					{ name: "order_ref", type: "text", required: true, max: 60 },
					{ name: "idempotency_key", type: "text", max: 128 },
					{ name: "cart_snapshot", type: "json" },
					{ name: "customer_details", type: "json" },
					{ name: "shipping", type: "json" },
					{ name: "personalisation_refs", type: "json" },
					{ name: "photo_refs", type: "json" },
					{ name: "stripe_session_id", type: "text", max: 120 },
					{ name: "stripe_payment_intent", type: "text", max: 120 },
					{ name: "checkout_url", type: "text", max: 2048 },
					{
						name: "payment_status",
						type: "select",
						maxSelect: 1,
						values: ["pending_payment", "paid", "payment_failed", "cancelled", "expired"],
					},
					{ name: "amount_total", type: "number" },
					{ name: "currency", type: "text", max: 8 },
					{ name: "created", type: "autodate", onCreate: true, onUpdate: false },
					{ name: "updated", type: "autodate", onCreate: true, onUpdate: true },
				],
				indexes: [
					"CREATE UNIQUE INDEX idx_test_orders_order_ref ON test_orders (order_ref)",
					"CREATE UNIQUE INDEX idx_test_orders_idem ON test_orders (idempotency_key) WHERE idempotency_key != ''",
					"CREATE UNIQUE INDEX idx_test_orders_session ON test_orders (stripe_session_id) WHERE stripe_session_id != ''",
				],
			});
			app.save(collection);
		}
	},
	(app) => {
		try {
			app.delete(app.findCollectionByNameOrId("test_orders"));
		} catch (_) {
			// already gone
		}
	},
);
