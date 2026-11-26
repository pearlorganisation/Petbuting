/// <reference path="../pb_data/types.d.ts" />

// Adds a `personalisation_record_id` field to the server-only `test_orders`
// collection so the isolated Stripe test flow can persist personalisation data
// against a unique ID generated BEFORE the Checkout Session is created, and the
// test webhook can verify that ID against the session metadata instead of
// matching by customer email.
//
// This is a TEST-ONLY schema change. It does not touch custom_orders,
// mug_orders, the live webhook, live orders, products, prices, shipping,
// customer records, personalisation forms, uploaded photos, or confirmation
// emails. Every rule on test_orders remains null (server-side superuser only).

migrate(
	(app) => {
		let collection;
		try {
			collection = app.findCollectionByNameOrId("test_orders");
		} catch (_) {
			// test_orders does not exist yet on this database; nothing to extend.
			return;
		}

		const existing = collection.fields.getByName("personalisation_record_id");
		if (existing) {
			if (existing.type() === "text") return; // correct type already, skip
			collection.fields.removeByName("personalisation_record_id");
		}

		collection.fields.add(
			new TextField({
				name: "personalisation_record_id",
				max: 60,
			}),
		);
		app.save(collection);
	},
	(app) => {
		try {
			const collection = app.findCollectionByNameOrId("test_orders");
			if (collection.fields.getByName("personalisation_record_id")) {
				collection.fields.removeByName("personalisation_record_id");
				app.save(collection);
			}
		} catch (_) {
			// already gone
		}
	},
);
