import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useSearchParams } from 'react-router-dom';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import Footer from '@/pages/builder/shared/Footer';
import apiServerClient from '@/lib/apiServerClient';
import { useEcommerceCart } from '@/components/builder/blocks/EcommerceCart';

const PAGE_STYLE = {
	'--font-primary': "'Young Serif', serif",
	'--font-secondary': "'Hanken Grotesk', sans-serif",
};
const FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

const SHIPPING_CENTS = 995; // A$9.95

function formatAUD(cents) {
	return `A$${(cents / 100).toFixed(2)}`;
}

export default function TestCheckoutPage() {
	const { items, clearCart } = useEcommerceCart();
	const [searchParams] = useSearchParams();
	const successRef = searchParams.get('status') === 'success' ? searchParams.get('ref') : '';
	const cancelled = searchParams.get('status') === 'cancelled';

	const [status, setStatus] = useState({ loading: true, configured: false, webhook_configured: false, pocketbase_configured: false });
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [phone, setPhone] = useState('');
	const [errors, setErrors] = useState({});
	const [submitting, setSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState('');
	const [verify, setVerify] = useState({ loading: !!successRef, verified: false, error: '' });
	

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const resp = await apiServerClient.fetch('/stripe/test/status');
				const data = await resp.json();
				if (!cancelled) setStatus({ loading: false, ...data });
			} catch (e) {
				if (!cancelled) setStatus({ loading: false, configured: false, webhook_configured: false, pocketbase_configured: false });
			}
		})();
		return () => { cancelled = true; };
	}, []);

	useEffect(() => {
	if (!successRef) return undefined;
	let stop = false;
	let attempts = 0;
	const run = async () => {
		attempts += 1;
		try {
			const resp = await apiServerClient.fetch(`/stripe/test/verify?ref=${encodeURIComponent(successRef)}`);
			const data = await resp.json().catch(() => ({}));
			if (stop) return;
			if (data.verified) {
				setVerify({ loading: false, verified: true, error: '' });
				clearCart();
				return;
			}
			if (attempts < 5) {
				setTimeout(run, 2000);
			} else {
				setVerify({ loading: false, verified: false, error: data.error || 'Payment could not be verified.' });
			}
		} catch (e) {
			if (!stop) setVerify({ loading: false, verified: false, error: 'Network error while verifying payment.' });
		}
	};
	run();
	return () => { stop = true; };
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [successRef]);

	const subtotal = useMemo(
		() => items.reduce((sum, item) => sum + Math.round(Number(item.price_amount) || 0) * (item.quantity || 1), 0),
		[items],
	);
	const total = subtotal + SHIPPING_CENTS;

	function validate() {
		const e = {};
		if (!name.trim()) e.name = 'Please enter your full name.';
		if (!email.trim()) {
			e.email = 'Please enter your email address.';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			e.email = 'Please enter a valid email address.';
		}
		setErrors(e);
		return Object.keys(e).length === 0;
	}

	async function startCheckout() {
		if (!validate()) return;
		if (!items.length) return;
		setSubmitting(true);
		setSubmitError('');
		try {
			const resp = await apiServerClient.fetch('/stripe/test/create-checkout-session', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					items,
					customer: { name: name.trim(), email: email.trim(), phone: phone.trim() },
					origin: window.location.origin,
				}),
			});
			const data = await resp.json().catch(() => ({}));
			if (!resp.ok) {
				setSubmitting(false);
				setSubmitError(data?.message || data?.error || 'Could not start test checkout.');
				return;
			}
			if (data.checkout_url) {
				window.location.assign(data.checkout_url);
			} else {
				setSubmitting(false);
				setSubmitError('Stripe did not return a checkout URL.');
			}
		} catch (err) {
			setSubmitting(false);
			setSubmitError('Network error starting test checkout.');
		}
	}

	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>Test Checkout (Stripe Test Mode) | Pet Bunting</title>
				<meta name="description" content="Isolated Stripe test-mode checkout for Pet Bunting. Not linked from the public store." />
				<meta name="robots" content="noindex,nofollow" />
			</Helmet>
			<Page pageId="test-checkout" locale="system" style={PAGE_STYLE} googleFontsHref={FONTS_HREF} customFontsCss="">
				<Header />
				<div className="page__blocks">
					<section className="pb-section pb-section--cream" id="test-checkout">
						<div className="pb-container pb-container--narrow">
							<div className="pb-mug__head">
								<span className="pb-eyebrow">Internal Test Only</span>
								<h1 className="pb-h2">Stripe Test-Mode Checkout</h1>
								<p className="pb-lead">
									This is an isolated, test-only direct Stripe Checkout flow. It is not linked from the
									public store and uses Stripe test mode only — no real customers are charged and no live
									order confirmation emails are sent. The public Hostinger Checkout is unchanged.
								</p>
							</div>

							<div className="pb-test__banner">
								<strong>TEST MODE</strong>
								<span>Use Stripe test cards only (e.g. 4242 4242 4242 4242). Do not enter real card details.</span>
							</div>

							{successRef ? (
								verify.loading ? (
									<p className="pb-body">Verifying your test payment with Stripe…</p>
								) : verify.verified ? (
									<div className="pb-mug__confirmation">
										<div className="pb-mug__confirmation-icon" aria-hidden="true">&#10003;</div>
										<h2 className="pb-h3">Test payment verified</h2>
										<p className="pb-body">
											Stripe confirmed the payment for reference <strong>{successRef}</strong>. The order
											is marked <strong>paid</strong>. No live confirmation email was sent.
										</p>
										<div className="pb-btn-group pb-mug__confirmation-actions">
											<Link to="/" className="pb-btn pb-btn--outline">Back to site</Link>
										</div>
									</div>
								) : (
									<div className="pb-mug__confirmation">
										<h2 className="pb-h3">Payment not verified</h2>
										<p className="pb-body">{verify.error || 'Stripe has not confirmed this payment.'}</p>
										<div className="pb-btn-group pb-mug__confirmation-actions">
											<Link to="/test-checkout" className="pb-btn pb-btn--primary">Try again</Link>
										</div>
									</div>
								)
							) : cancelled ? (
								<div className="pb-mug__confirmation">
									<h2 className="pb-h3">Test checkout cancelled</h2>
									<p className="pb-body">The test checkout was cancelled or abandoned. No charge was made.</p>
									<div className="pb-btn-group pb-mug__confirmation-actions">
										<Link to="/test-checkout" className="pb-btn pb-btn--primary">Try again</Link>
									</div>
								</div>
							) : status.loading ? (
								<p className="pb-body">Checking test checkout configuration…</p>
							) : !status.configured ? (
								<div className="pb-mug__card">
									<h2 className="pb-h3">Test checkout is not configured yet</h2>
									<p className="pb-body">
										{status.key_mode === 'live' ? (
											<>The configured <code>STRIPE_SECRET_KEY</code> is a <strong>live</strong> key. The isolated test checkout requires a Stripe <em>test-mode</em> secret key (<code>sk_test_…</code>). Save a test-mode key as <code>STRIPE_SECRET_KEY</code>, then reload this page.</>
										) : status.key_mode === 'unknown' ? (
											<>The configured <code>STRIPE_SECRET_KEY</code> is not a recognised Stripe test-mode key. Save a Stripe <em>test-mode</em> secret key (<code>sk_test_…</code>) as <code>STRIPE_SECRET_KEY</code>, then reload this page.</>
										) : (
											<>The <code>STRIPE_SECRET_KEY</code> secret is not set. Save your Stripe <em>test-mode</em> secret key (<code>sk_test_…</code>) as a Secret named <code>STRIPE_SECRET_KEY</code>, then reload this page.</>
										)}
									</p>
									<p className="pb-mug__note">
										This test flow uses a separate key from the live Hostinger store connection. Using a
										test key here does not affect the live store, products, prices or shipping.
									</p>
								</div>
							) : (
								<div className="pb-mug__card">
									<h2 className="pb-h3 pb-mug__step-title">Order summary</h2>
									{items.length === 0 ? (
										<p className="pb-body">
											Your cart is empty. <Link to="/shop">Add a product</Link> to test the checkout flow.
										</p>
									) : (
										<ul className="pb-test__items">
											{items.map((item) => {
												// const key = item.variant_id || item.id;
												const key = `${item.variant_id || item.id}::${item.order_ref || ''}`;
												const price = item.price_formatted || (item.price_amount ? formatAUD(item.price_amount) : '');
												return (
													<li key={key} className="pb-test__item">
														{item.image ? (
															<img src={item.image} alt="" className="pb-test__item-img" />
														) : null}
														<div className="pb-test__item-main">
															<span className="pb-test__item-title">{item.title || item.name}</span>
															{item.variant_title ? (
																<span className="pb-test__item-variant">{item.variant_title}</span>
															) : null}
															<span className="pb-test__item-meta">
																Qty {item.quantity} · {price}
															</span>
														</div>
													</li>
												);
											})}
										</ul>
									)}

									<dl className="pb-test__totals">
										<div><dt>Subtotal</dt><dd>{subtotal ? formatAUD(subtotal) : '—'}</dd></div>
										<div><dt>Australian shipping</dt><dd>{formatAUD(SHIPPING_CENTS)}</dd></div>
										<div className="pb-test__total"><dt>Total (test)</dt><dd>{formatAUD(total)}</dd></div>
									</dl>

									<div className="pb-mug__customer">
										<h3 className="pb-mug__customer-title">Customer details (test)</h3>
										<div className="pb-mug__customer-grid">
											<div className="pb-mug__field">
												<label className="pb-mug__field-label" htmlFor="tc-name">
													Full name <span className="pb-mug__req">*</span>
												</label>
												<input id="tc-name" className="pb-mug__input" type="text" value={name} onChange={(e) => setName(e.target.value)} />
												{errors.name ? <p className="pb-mug__field-error">{errors.name}</p> : null}
											</div>
											<div className="pb-mug__field">
												<label className="pb-mug__field-label" htmlFor="tc-email">
													Email address <span className="pb-mug__req">*</span>
												</label>
												<input id="tc-email" className="pb-mug__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
												{errors.email ? <p className="pb-mug__field-error">{errors.email}</p> : null}
											</div>
											<div className="pb-mug__field">
												<label className="pb-mug__field-label" htmlFor="tc-phone">Contact number</label>
												<input id="tc-phone" className="pb-mug__input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
											</div>
										</div>
									</div>

									{submitError ? <p className="pb-mug__error">{submitError}</p> : null}

									<div className="pb-mug__nav">
										<button
											type="button"
											className="pb-btn pb-btn--primary"
											disabled={!items.length || submitting}
											onClick={startCheckout}
										>
											{submitting ? 'Starting test checkout…' : 'Start Test Checkout'}
										</button>
									</div>

									{!status.webhook_configured ? (
										<p className="pb-mug__note" style={{ marginTop: 16 }}>
											Webhook signing secret not configured. Payment status will not update automatically
											until <code>STRIPE_WEBHOOK_SECRET</code> is set (test value for Preview) and the test
											webhook endpoint is registered in Stripe.
										</p>
									) : null}
									{!status.pocketbase_configured ? (
										<p className="pb-mug__note" style={{ marginTop: 8 }}>
											PocketBase admin credentials (<code>PB_SUPERUSER_EMAIL</code> /
											<code> PB_SUPERUSER_PASSWORD</code>) are not set, so the order snapshot cannot be saved.
										</p>
									) : null}
								</div>
							)}
						</div>
					</section>
					<Footer />
				</div>
			</Page>
		</>
	);
}
