/// <reference path="../pb_data/types.d.ts" />

// Isolated TEST-ONLY per-item order ledger for the direct Stripe Checkout test
// flow.
//
// `test_order_items` holds ONE distinct record PER cart item, each linked to:
//   - one unique internal order ID          (order_ref, shared with test_orders)
//   - one unique order-item ID              (order_item_id)
//   - one unique personalisation record ID  (personalisation_record_id)
// plus the exact product/variation/option selections, pet name, engraving text
// and instructions, uploaded-photo references, quantity, unit price, line
// total, allocated shipping charge and customer details for THAT item.
//
// This replaces the previous email-based / single-personalisation-record
// mapping: a cart with multiple personalised products now keeps each item's
// personalisation independent and matched by its own IDs, never by email.
//
// Every rule is null: only server-side superuser code (the Express test routes)
// can create/read/update these records. The public REST API cannot reach them.
// This collection is completely separate from live custom_orders / mug_orders
// and from the Hostinger Online Store.

migrate(
	(app) => {
		let collection;
		try {
			collection = app.findCollectionByNameOrId("test_order_items");
		} catch (_) {
			collection = new Collection({
				type: "base",
				name: "test_order_items",
				listRule: null,
				viewRule: null,
				createRule: null,
				updateRule: null,
				deleteRule: null,
				fields: [
					{ name: "order_item_id", type: "text", required: true, max: 60 },
					{ name: "personalisation_record_id", type: "text", required: true, max: 60 },
					{ name: "order_ref", type: "text", required: true, max: 60 },
					{ name: "product_id", type: "text", max: 120 },
					{ name: "product_title", type: "text", max: 200 },
					{ name: "variant_id", type: "text", max: 120 },
					{ name: "variant_title", type: "text", max: 200 },
					{ name: "design", type: "text", max: 200 },
					{ name: "option_selections", type: "json" },
					{ name: "pet_name", type: "text", max: 120 },
					{ name: "engraving_front", type: "text", max: 200 },
					{ name: "engraving_back", type: "text", max: 200 },
					{ name: "engraving_instructions", type: "text", max: 2000 },
					{ name: "photo_refs", type: "json" },
					{ name: "product_image_url", type: "text", max: 2048 },
					{ name: "personalisation", type: "json" },
					{ name: "customer_instructions", type: "text", max: 2000 },
					{ name: "quantity", type: "number", min: 1 },
					{ name: "unit_price_cents", type: "number" },
					{ name: "line_total_cents", type: "number" },
					{ name: "currency", type: "text", max: 8 },
					{ name: "shipping_method", type: "text", max: 120 },
					{ name: "shipping_amount_cents", type: "number" },
					{ name: "customer_name", type: "text", max: 120 },
					{ name: "customer_email", type: "email" },
					{ name: "customer_phone", type: "text", max: 40 },
					{ name: "delivery_details", type: "json" },
					{
						name: "payment_status",
						type: "select",
						maxSelect: 1,
						values: ["pending_payment", "paid", "payment_failed", "cancelled", "expired"],
					},
					{ name: "created", type: "autodate", onCreate: true, onUpdate: false },
					{ name: "updated", type: "autodate", onCreate: true, onUpdate: true },
				],
				indexes: [
					"CREATE UNIQUE INDEX idx_test_order_items_item ON test_order_items (order_item_id)",
					"CREATE UNIQUE INDEX idx_test_order_items_pers ON test_order_items (personalisation_record_id)",
					"CREATE INDEX idx_test_order_items_order ON test_order_items (order_ref)",
				],
			});
			app.save(collection);
		}
	},
	(app) => {
		try {
			app.delete(app.findCollectionByNameOrId("test_order_items"));
		} catch (_) {
			// already gone
		}
	},
);
