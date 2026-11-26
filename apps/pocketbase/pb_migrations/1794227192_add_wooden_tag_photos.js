/// <reference path="../pb_data/types.d.ts" />

migrate(
	(app) => {
		const gallery = app.findCollectionByNameOrId('gallery_images');
		const seedId = (key) => $security.sha256(key).substring(0, 15);
		const photos = [
			{
				key: 'lokum-bone',
				image_url: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6abd1b52b7eb6d665e61c0dc7a6aed38.jpg',
				title: 'Personalised Bone Tag',
				alt_text: 'A dog wearing a bone-shaped personalised tag engraved with the name Lokum',
			},
			{
				key: 'coco-hexagon',
				image_url: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/11de00d953c976b468afab4d2ae6b587.jpg',
				title: 'Hexagon Paw Tag',
				alt_text: 'A hexagonal wooden pet tag engraved with a paw print and the name Coco',
			},
			{
				key: 'megan-bone',
				image_url: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7de22c0f6a861f458abadd1e5a4e8a43.jpg',
				title: 'Wooden Bone Tag',
				alt_text: 'A wooden bone-shaped pet tag engraved with the name Megan',
			},
			{
				key: 'rolo-hexagon',
				image_url: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7a0c58f0f9d82875fb5a06afb42bfc60.jpg',
				title: 'Wooden Paw Tag',
				alt_text: 'A wooden pet tag engraved with a paw print and the name Rolo',
			},
			{
				key: 'wooden-tag-shapes',
				image_url: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a44e82ce5ef09a930a58d75f960cff36.jpg',
				title: 'Personalised Wooden Shapes',
				alt_text: 'Three engraved wooden pet tags in round, square and hexagonal shapes',
			},
		];
		photos.forEach((photo, index) => {
			const existing = app.findRecordsByFilter(
				'gallery_images',
				'collection_key = "wooden-tags" && image_url = "' + photo.image_url + '"',
				'',
				1,
				0,
			);
			if (existing.length) return;
			const record = new Record(gallery);
			record.set('id', seedId('gallery_images:wooden-tags:' + photo.key));
			record.set('collection_key', 'wooden-tags');
			record.set('image_url', photo.image_url);
			record.set('title', photo.title);
			record.set('alt_text', photo.alt_text);
			record.set('sort_order', index + 2);
			app.save(record);
		});
	},
	(app) => {
		const seedId = (key) => $security.sha256(key).substring(0, 15);
		for (const key of ['lokum-bone', 'coco-hexagon', 'megan-bone', 'rolo-hexagon', 'wooden-tag-shapes']) {
			const records = app.findRecordsByFilter('gallery_images', 'id = "' + seedId('gallery_images:wooden-tags:' + key) + '"', '', 1, 0);
			if (records.length) app.delete(records[0]);
		}
	},
);
