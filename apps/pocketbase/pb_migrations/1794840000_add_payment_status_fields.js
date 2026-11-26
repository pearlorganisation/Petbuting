/// <reference path="../pb_data/types.d.ts" />

// Adds payment tracking fields to the custom_orders and mug_orders collections
// so unpaid personalisation requests can be distinguished from paid orders.
//
//   payment_status           pending_payment | paid | payment_failed | cancelled
//   confirmation_email_sent  bool — guards the paid-order confirmation email so
//                            duplicate webhook events send exactly one confirmation.
//
// These collections capture personalisation REQUESTS (created before checkout).
// The existing `status` field (pending/paid/completed/cancelled) is left untouched
// so no existing data or fulfilment workflow is affected; `payment_status` is the
// dedicated payment-verification flag driven by the Stripe webhook.

migrate(
	(app) => {
		const collections = ["custom_orders", "mug_orders"];

		for (const name of collections) {
			let collection;
			try {
				collection = app.findCollectionByNameOrId(name);
			} catch (_) {
				// Collection may not exist on a fresh DB; nothing to extend.
				continue;
			}

			let changed = false;

			if (!collection.fields.getByName("payment_status")) {
				collection.fields.add(new SelectField({
					name: "payment_status",
					maxSelect: 1,
					values: ["pending_payment", "paid", "payment_failed", "cancelled"],
				}));
				changed = true;
			}

			if (!collection.fields.getByName("confirmation_email_sent")) {
				collection.fields.add(new BoolField({
					name: "confirmation_email_sent",
				}));
				changed = true;
			}

			if (changed) {
				app.save(collection);
			}

			// Backfill existing records: every pre-existing request is pending payment
			// and has not yet had a paid confirmation sent.
			let records = [];
			try {
				records = app.findAllRecords(name);
			} catch (_) {
				records = [];
			}
			for (const r of records) {
				let dirty = false;
				if (!r.getString("payment_status")) {
					r.set("payment_status", "pending_payment");
					dirty = true;
				}
				if (!r.getBool("confirmation_email_sent")) {
					r.set("confirmation_email_sent", false);
					dirty = true;
				}
				if (dirty) {
					app.save(r);
				}
			}
		}
	},
	(app) => {
		// Down: remove the added fields. Existing `status` field is untouched.
		for (const name of ["custom_orders", "mug_orders"]) {
			let collection;
			try {
				collection = app.findCollectionByNameOrId(name);
			} catch (_) {
				continue;
			}

			const toRemove = ["payment_status", "confirmation_email_sent"];
			let changed = false;
			for (const fieldName of toRemove) {
				const field = collection.fields.getByName(fieldName);
				if (field) {
					collection.fields.removeByName(fieldName);
					changed = true;
				}
			}
			if (changed) {
				app.save(collection);
			}
		}
	},
);
