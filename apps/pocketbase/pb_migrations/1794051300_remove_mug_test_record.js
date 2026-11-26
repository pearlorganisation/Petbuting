/// <reference path="../pb_data/types.d.ts" />

// One-time cleanup: remove the verification test record created during the
// build (order_ref PB-MUG-TEST123) so it is not copied into production on the
// first publish. Safe no-op on databases that never held the test record.
migrate(
	(app) => {
		let records = [];
		try {
			records = app.findRecordsByFilter("mug_orders", "order_ref = 'PB-MUG-TEST123'");
		} catch (_) {
			records = [];
		}
		for (const record of records) {
			try {
				app.delete(record);
			} catch (_) {
				// ignore individual delete failures
			}
		}
	},
	(app) => {
		// nothing to restore — this only removed synthetic test data
	},
);
