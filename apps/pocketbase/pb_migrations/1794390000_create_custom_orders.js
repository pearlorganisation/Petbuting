/// <reference path="../pb_data/types.d.ts" />

migrate(
	(app) => {
		let exists = true;
		try {
			app.findCollectionByNameOrId("custom_orders");
		} catch (_) {
			exists = false;
		}

		if (!exists) {
			const collection = new Collection({
				type: "base",
				name: "custom_orders",
				// Anonymous submission form (like mug_orders / contact_form): anyone may
				// create, nobody may list/view/update/delete via REST. Only the superuser
				// (Horizons Data tab / dashboard) can read the records.
				listRule: null,
				viewRule: null,
				createRule: "",
				updateRule: null,
				deleteRule: null,
				fields: [
					{ name: "order_ref", type: "text", max: 60 },
					{ name: "product_type", type: "text", required: true, max: 120 },
					{ name: "customer_name", type: "text", required: true, max: 120 },
					{ name: "email", type: "email", required: true },
					{ name: "phone", type: "text", max: 40 },
					{ name: "quantity", type: "number", min: 1 },
					{ name: "personalization", type: "json" },
					{ name: "instructions", type: "text", max: 2000 },
					{
						name: "status",
						type: "select",
						maxSelect: 1,
						values: ["pending", "paid", "completed", "cancelled"],
					},
					{ name: "created", type: "autodate", onCreate: true, onUpdate: false },
					{ name: "updated", type: "autodate", onCreate: true, onUpdate: true },
				],
			});
			app.save(collection);
		}

		// Rate limit the public create endpoint (10 submissions / 10 minutes).
		const label = "custom_orders:create";
		const settings = app.settings();
		const existingRules = settings.rateLimits.rules || [];
		const hasRule = existingRules.some((rule) => rule.label === label);

		if (!hasRule) {
			existingRules.push({
				label,
				audience: "",
				duration: 10 * 60,
				maxRequests: 10,
			});
			settings.rateLimits = {
				enabled: true,
				rules: existingRules,
			};
			app.save(settings);
		}
	},
	(app) => {
		const label = "custom_orders:create";
		const settings = app.settings();
		const existingRules = settings.rateLimits.rules || [];
		settings.rateLimits = {
			enabled: settings.rateLimits.enabled,
			rules: existingRules.filter((rule) => rule.label !== label),
		};
		app.save(settings);

		try {
			app.delete(app.findCollectionByNameOrId("custom_orders"));
		} catch (_) {
			// already gone
		}
	},
);
