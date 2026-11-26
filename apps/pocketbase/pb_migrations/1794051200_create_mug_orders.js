/// <reference path="../pb_data/types.d.ts" />

migrate(
	(app) => {
		let exists = true;
		try {
			app.findCollectionByNameOrId("mug_orders");
		} catch (_) {
			exists = false;
		}

		if (!exists) {
			const collection = new Collection({
				type: "base",
				name: "mug_orders",
				// Anonymous submission form (like contact_form): anyone may create,
				// nobody may list/view/update/delete via REST. The photo and customer
				// details stay private — only the superuser (Horizons Data tab / dashboard)
				// can read them, and the after-create hook emails the business owner.
				listRule: null,
				viewRule: null,
				createRule: "",
				updateRule: null,
				deleteRule: null,
				fields: [
					{ name: "order_ref", type: "text", max: 60 },
					{ name: "customer_name", type: "text", required: true, max: 120 },
					{ name: "email", type: "email", required: true },
					{ name: "phone", type: "text", max: 40 },
					{ name: "pet_name", type: "text", required: true, max: 120 },
					{ name: "design", type: "text", required: true, max: 120 },
					{ name: "mug_type", type: "text", max: 120 },
					{ name: "quantity", type: "number", min: 1 },
					{ name: "instructions", type: "text", max: 2000 },
					{
						name: "photo",
						type: "file",
						required: true,
						maxSelect: 1,
						maxSize: 10485760,
						mimeTypes: ["image/jpeg", "image/png", "image/webp"],
					},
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
		const label = "mug_orders:create";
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
		const label = "mug_orders:create";
		const settings = app.settings();
		const existingRules = settings.rateLimits.rules || [];
		settings.rateLimits = {
			enabled: settings.rateLimits.enabled,
			rules: existingRules.filter((rule) => rule.label !== label),
		};
		app.save(settings);

		try {
			app.delete(app.findCollectionByNameOrId("mug_orders"));
		} catch (_) {
			// already gone
		}
	},
);
