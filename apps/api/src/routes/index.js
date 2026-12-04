import { Router } from 'express';
import healthCheck from './health-check.js';
import stripeWebhook from './stripe-webhook.js';
import stripeTestStatus from './stripe-test-status.js';
import stripeTestCheckout from './stripe-test-checkout.js';
import stripeTestWebhook from './stripe-test-webhook.js';
import stripeTestVerify from './stripe-test-verify.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    // Stripe signs and posts payment events here. Registered before body-size
    // concerns; the raw body is captured in main.js for signature verification.
    router.post('/stripe/webhook', stripeWebhook);

    // Isolated TEST-ONLY direct Stripe Checkout flow. Not linked from the public
    // store; uses Stripe test mode only and never touches live orders/emails.
    router.get('/stripe/test/status', stripeTestStatus);
    router.post('/stripe/test/create-checkout-session', stripeTestCheckout);
    router.get('/stripe/test/verify', stripeTestVerify);
    // Separate test-mode webhook endpoint at /hcgi/api/stripe/test-webhook.
    // The live /stripe/webhook route above is untouched. This endpoint only ever
    // updates the server-only `test_orders` collection and sends no emails.
    router.post('/stripe/test-webhook', stripeTestWebhook);

    return router;
};

