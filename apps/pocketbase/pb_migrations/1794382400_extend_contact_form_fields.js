/// <reference path="../pb_data/types.d.ts" />

migrate(
	(app) => {
		const collection = app.findCollectionByNameOrId("contact_form");

		const has = (name) => {
			try {
				const f = collection.fields.getByName(name);
				return !!f;
			} catch (_) {
				return false;
			}
		};

		if (!has("phone")) {
			collection.fields.add(new TextField({ name: "phone", max: 40 }));
		}

		if (!has("enquiry_type")) {
			collection.fields.add(
				new SelectField({
					name: "enquiry_type",
					maxSelect: 1,
					values: [
						"General Enquiry",
						"Existing Order",
						"Personalised Metal Name Tags",
						"Wooden Name Tags",
						"Custom Printed Mugs",
						"Pet Accessories",
						"Personalised Gift Packages",
						"Delivery and Collection",
						"Other",
					],
				}),
			);
		}

		if (!has("order_number")) {
			collection.fields.add(new TextField({ name: "order_number", max: 60 }));
		}

		if (!has("attachment")) {
			collection.fields.add(
				new FileField({
					name: "attachment",
					maxSelect: 1,
					maxSize: 10485760,
					mimeTypes: [
						"image/jpeg",
						"image/png",
						"image/webp",
						"application/pdf",
					],
				}),
			);
		}

		app.save(collection);
	},
	(app) => {
		const collection = app.findCollectionByNameOrId("contact_form");
		["phone", "enquiry_type", "order_number", "attachment"].forEach((name) => {
			try {
				collection.fields.removeByName(name);
			} catch (_) {
				// already absent
			}
		});
		app.save(collection);
	},
);
