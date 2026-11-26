import { isIntegrationConfigured } from '../utils/integrationConfig.js';
import { isPbAdminConfigured } from '../utils/pbAdmin.js';
import { getStripeKeyMode } from '../utils/stripeKeyMode.js';

// Reports whether the isolated Stripe test checkout is ready to use.
// The frontend checks this BEFORE offering the "Start Test Checkout" action so
// an unconfigured or non-test key never fires a failing request on page load.
//
// `configured` is true ONLY when STRIPE_SECRET_KEY is a recognised Stripe
// TEST-mode key (sk_test_… / rk_test_…). A live key is reported as not
// configured so the isolated test path can never accidentally charge real
// customers. Only the key MODE is reported — never the key value itself.
export default (req, res) => {
	const keyMode = getStripeKeyMode();
	// const webhookConfigured = isIntegrationConfigured('STRIPE_WEBHOOK_SECRET');
	const webhookConfigured = isIntegrationConfigured('STRIPE_TEST_WEBHOOK_SECRET');

	res.json({
		configured: keyMode === 'test',
		key_mode: keyMode,
		webhook_configured: webhookConfigured,
		pocketbase_configured: isPbAdminConfigured(),
		mode: 'test',
	});
};
