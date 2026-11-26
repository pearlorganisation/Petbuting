// Removes the two metal-tags gallery photographs that depict crystal-bordered
// tags. Pet Bunting no longer sells crystal products, so these images and their
// crystal-referencing titles/alt text are removed from the public gallery.
// Historical custom_orders / mug_orders records are untouched.
migrate((app) => {
	const galleryCol = app.findCollectionByNameOrId("gallery_images");

	const crystalImageUrls = [
		"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3633e410dbc232fa1d496f08119423ae.jpg",
		"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6a3bef20362a5dbab3466994939c0b1c.jpg",
	];

	for (const url of crystalImageUrls) {
		let records = [];
		try {
			records = app.findRecordsByFilter(
				"gallery_images",
				"image_url = '" + url + "'",
				"",
				100,
				0,
			);
		} catch (_) {
			records = [];
		}
		for (const rec of records) {
			try {
				app.deleteRecord(rec);
			} catch (_) {
				// already gone — ignore
			}
		}
	}

	// Reference galleryCol so the collection is touched (keeps migration honest).
	void galleryCol;
}, (app) => {
	// Non-reversible data removal — no automatic down migration.
	// The original seed migration (1794226200) remains the source of truth.
});
