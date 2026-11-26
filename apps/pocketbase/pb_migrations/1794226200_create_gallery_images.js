/// <reference path="../pb_data/types.d.ts" />

migrate(
	(app) => {
		// 1. Create gallery_images collection — public read, authenticated write.
		let galleryExists = true;
		try {
			app.findCollectionByNameOrId("gallery_images");
		} catch (_) {
			galleryExists = false;
		}

		if (!galleryExists) {
			const collection = new Collection({
				type: "base",
				name: "gallery_images",
				// Anyone may browse the galleries; only a signed-in admin may add/edit/remove.
				listRule: "",
				viewRule: "",
				createRule: "@request.auth.id != ''",
				updateRule: "@request.auth.id != ''",
				deleteRule: "@request.auth.id != ''",
				fields: [
					{
						name: "collection_key",
						type: "select",
						required: true,
						maxSelect: 1,
						values: ["metal-tags", "wooden-tags", "photo-products"],
					},
					{ name: "image_url", type: "text", max: 2048 },
					{
						name: "image_file",
						type: "file",
						maxSelect: 1,
						maxSize: 10485760,
						mimeTypes: ["image/jpeg", "image/png", "image/webp"],
					},
					{ name: "title", type: "text", max: 200 },
					{ name: "alt_text", type: "text", max: 400 },
					{ name: "sort_order", type: "number" },
					{ name: "created", type: "autodate", onCreate: true, onUpdate: false },
					{ name: "updated", type: "autodate", onCreate: true, onUpdate: true },
				],
			});
			app.save(collection);
		}

		// 2. Close public sign-up on users — gallery management is admin-only.
		try {
			const usersCol = app.findCollectionByNameOrId("users");
			usersCol.createRule = null;
			app.save(usersCol);
		} catch (_) {
			// ignore
		}

		// 3. Seed the gallery admin account.
		const adminEmail = "admin@petbunting.com";
		let admin = null;
		try {
			admin = app.findFirstRecordByEmail("users", adminEmail);
		} catch (_) {
			admin = null;
		}
		if (!admin) {
			const usersCol = app.findCollectionByNameOrId("users");
			admin = new Record(usersCol);
			admin.set("email", adminEmail);
			admin.set("password", "BuntingGallery2026!");
			admin.set("name", "Gallery Admin");
			admin.set("verified", true);
			app.save(admin);
		}

		// 4. Seed existing product photographs into the three galleries.
		const galleryCol = app.findCollectionByNameOrId("gallery_images");
		const seeds = [
			{ collection_key: "metal-tags", title: "Gold Heart", image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg", alt_text: "Gold heart-shaped pet tags with name and reverse engraving on a leather collar", sort_order: 1 },
			{ collection_key: "metal-tags", title: "Sparkling Paw", image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3633e410dbc232fa1d496f08119423ae.jpg", alt_text: "Silver pet tag with a pink glitter paw and crystal border", sort_order: 2 },
			{ collection_key: "metal-tags", title: "Crystal Heart", image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6a3bef20362a5dbab3466994939c0b1c.jpg", alt_text: "Silver heart-shaped pet tag with a crystal border and Bella engraving", sort_order: 3 },
			{ collection_key: "metal-tags", title: "Gold Bone", image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/0913db619c43a8a33de3f74ce6d9cae8.jpg", alt_text: "Gold bone-shaped pet tag with name and paw engraving", sort_order: 4 },
			{ collection_key: "metal-tags", title: "Glitter Bone", image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/29a8129f7a4b043152a163dedaa71689.jpg", alt_text: "Silver bone-shaped pet tags with glitter edging and front and reverse engraving", sort_order: 5 },
			{ collection_key: "metal-tags", title: "Gold Circle", image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/930d1c1e49f9ef067b028d6510463ebe.jpg", alt_text: "Round gold pet tag engraved with the name Loki", sort_order: 6 },
			{ collection_key: "metal-tags", title: "Silver Shapes", image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/d098b7de683e79e3c44afe487f174832.jpg", alt_text: "Personalised silver pet tags in bone, circle and rounded rectangle shapes", sort_order: 7 },
			{ collection_key: "wooden-tags", title: "Engraved Wooden Tag", image_url: "https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/95b0c5b4-0c61-4160-996a-17cb9d76f57e.png", alt_text: "Natural timber pet tag laser-engraved with paw prints and a name", sort_order: 1 },
			{ collection_key: "photo-products", title: "Custom Pet Photo Mug", image_url: "https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3677cab0-9fba-4635-af1a-fba14e4cd281.png", alt_text: "Custom pet photo printed on a premium ceramic mug", sort_order: 1 },
		];

		for (const seed of seeds) {
			let existing = [];
			try {
				existing = app.findRecordsByFilter(
					"gallery_images",
					"image_url = '" + seed.image_url + "'",
					"",
					1,
					0,
				);
			} catch (_) {
				existing = [];
			}
			if (!existing || existing.length === 0) {
				const rec = new Record(galleryCol);
				rec.set("collection_key", seed.collection_key);
				rec.set("image_url", seed.image_url);
				rec.set("title", seed.title);
				rec.set("alt_text", seed.alt_text);
				rec.set("sort_order", seed.sort_order);
				app.save(rec);
			}
		}
	},
	(app) => {
		try {
			app.delete(app.findCollectionByNameOrId("gallery_images"));
		} catch (_) {
			// already gone
		}
		try {
			const usersCol = app.findCollectionByNameOrId("users");
			usersCol.createRule = "";
			app.save(usersCol);
		} catch (_) {
			// ignore
		}
	},
);
