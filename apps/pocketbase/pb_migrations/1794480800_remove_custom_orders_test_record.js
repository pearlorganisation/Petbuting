/// <reference path="../pb_data/types.d.ts" />

// One-time cleanup: remove the notification-verification test record created
// during the build (order_ref PB-TEST-NOTIFY) so it is not copied into
// production on the next publish. Safe no-op on databases that never held it.
migrate(
	(app) => {
		let records = [];
		try {
			records = app.findRecordsByFilter("custom_orders", "order_ref = 'PB-TEST-NOTIFY'");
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
