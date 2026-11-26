/// <reference path="../pb_data/types.d.ts" />

migrate(
	(app) => {
		const gallery = app.findCollectionByNameOrId("gallery_images");
		const photos = [
			{
				image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg",
				title: "Luna",
				alt_text: "Personalised white pet photo mug with an illustrated dog portrait and botanical wreath, named Luna",
				sort_order: 2,
			},
			{
				image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/40492b04ca9138be181880c51425f7c2.jpg",
				title: "Jack",
				alt_text: "White personalised pet mug featuring a portrait of Jack, held in front of a matching dog portrait",
				sort_order: 3,
			},
			{
				image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/098275e06bf4dc4b86f91fdbbcb66697.jpg",
				title: "Riley and Ollie",
				alt_text: "Two white custom pet mugs with illustrated portraits of Riley the grey dog and Ollie the golden dog",
				sort_order: 4,
			},
			{
				image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/ab9d1334282df56c4964107e975004c0.jpg",
				title: "Milo and Daisy",
				alt_text: "Personalised ceramic mugs with custom cat and dog portraits, displayed together on a kitchen counter",
				sort_order: 5,
			},
			{
				image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a5fbe056807633c6ae8a16888b61e286.jpg",
				title: "Stella",
				alt_text: "Personalised white mug with a custom portrait of Stella, a golden dog, surrounded by flowers",
				sort_order: 6,
			},
			{
				image_url: "https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/80eecd82d2bb8029cc5ba549e3e88480.jpg",
				title: "Buddy",
				alt_text: "White personalised ceramic mug featuring a portrait of Buddy, a golden retriever",
				sort_order: 7,
			},
		];

		for (const photo of photos) {
			const existing = app.findRecordsByFilter(
				"gallery_images",
				"image_url = '" + photo.image_url + "'",
				"",
				1,
				0,
			);
			if (existing.length > 0) continue;

			const record = new Record(gallery);
			record.set("id", $security.sha256("gallery_images:photo-products:" + photo.image_url).substring(0, 15));
			record.set("collection_key", "photo-products");
			record.set("image_url", photo.image_url);
			record.set("title", photo.title);
			record.set("alt_text", photo.alt_text);
			record.set("sort_order", photo.sort_order);
			app.save(record);
		}
	},
	(app) => {
		const gallery = app.findCollectionByNameOrId("gallery_images");
		const urls = [
			"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg",
			"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/40492b04ca9138be181880c51425f7c2.jpg",
			"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/098275e06bf4dc4b86f91fdbbcb66697.jpg",
			"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/ab9d1334282df56c4964107e975004c0.jpg",
			"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a5fbe056807633c6ae8a16888b61e286.jpg",
			"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/80eecd82d2bb8029cc5ba549e3e88480.jpg",
		];
		for (const url of urls) {
			const records = app.findRecordsByFilter(
				"gallery_images",
				"image_url = '" + url + "'",
				"",
				1,
				0,
			);
			for (const record of records) app.delete(record);
		}
		app.save(gallery);
	},
);
