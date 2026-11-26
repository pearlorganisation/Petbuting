/// <reference path="../pb_data/types.d.ts" />

migrate(
	(app) => {
		let exists = true;
		try {
			app.findCollectionByNameOrId("reviews");
		} catch (_) {
			exists = false;
		}

		if (!exists) {
			const collection = new Collection({
				type: "base",
				name: "reviews",
				// Public may read only approved reviews; anyone may submit a
				// review (create). Moderation (update/delete) is superuser-only
				// via the Horizons Data dashboard. The before-create hook forces
				// status="pending" and verified_purchase=false so a submitter
				// can never self-approve or self-verify.
				listRule: "status = 'approved'",
				viewRule: "status = 'approved'",
				createRule: "",
				updateRule: null,
				deleteRule: null,
				fields: [
					{ name: "customer_name", type: "text", required: true, max: 120 },
					{ name: "email", type: "email", required: true },
					{ name: "product_purchased", type: "text", required: true, max: 200 },
					{
						name: "category",
						type: "select",
						required: true,
						maxSelect: 1,
						values: [
							"metal-tags",
							"wooden-tags",
							"custom-mugs",
							"pet-accessories",
							"gifts",
						],
					},
					{
						name: "rating",
						type: "number",
						required: true,
						min: 1,
						max: 5,
						onlyInt: true,
					},
					{ name: "review_title", type: "text", required: true, max: 200 },
					{ name: "review_body", type: "text", required: true, max: 2000 },
					{
						name: "pet_photo",
						type: "file",
						maxSelect: 1,
						maxSize: 10485760,
						mimeTypes: ["image/jpeg", "image/png", "image/webp"],
					},
					{ name: "verified_purchase", type: "bool" },
					{
						name: "status",
						type: "select",
						maxSelect: 1,
						values: ["pending", "approved", "rejected"],
					},
					{ name: "created", type: "autodate", onCreate: true, onUpdate: false },
					{ name: "updated", type: "autodate", onCreate: true, onUpdate: true },
				],
			});
			app.save(collection);
		}

		// Rate limit public review submissions (5 / 10 minutes).
		const label = "reviews:create";
		const settings = app.settings();
		const existingRules = settings.rateLimits.rules || [];
		const hasRule = existingRules.some((rule) => rule.label === label);

		if (!hasRule) {
			existingRules.push({
				label,
				audience: "",
				duration: 10 * 60,
				maxRequests: 5,
			});
			settings.rateLimits = {
				enabled: true,
				rules: existingRules,
			};
			app.save(settings);
		}
	},
	(app) => {
		const label = "reviews:create";
		const settings = app.settings();
		const existingRules = settings.rateLimits.rules || [];
		settings.rateLimits = {
			enabled: settings.rateLimits.enabled,
			rules: existingRules.filter((rule) => rule.label !== label),
		};
		app.save(settings);

		try {
			app.delete(app.findCollectionByNameOrId("reviews"));
		} catch (_) {
			// already gone
		}
	},
);
