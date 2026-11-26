// Static, value-free check of the Stripe secret key mode.
//
// We ONLY inspect the key PREFIX (sk_test_ / rk_test_ / sk_live_ / rk_live_),
// never the full key value. The key is never logged, returned, or sent to the
// client — only its MODE ('test' | 'live' | 'unknown' | 'unset').
//
// This is a purely static check: it does not call the Stripe API, so it is safe
// to run before any Stripe API use to guarantee the isolated test checkout can
// never charge real customers with a live key.

export function getStripeKeyMode() {
	const key = process.env.STRIPE_SECRET_KEY;
	if (!key) return 'unset';
	if (typeof key !== 'string') return 'unknown';
	if (key.startsWith('sk_test_') || key.startsWith('rk_test_')) return 'test';
	if (key.startsWith('sk_live_') || key.startsWith('rk_live_')) return 'live';
	return 'unknown';
}

export function isStripeTestKey() {
	return getStripeKeyMode() === 'test';
}
