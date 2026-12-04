// import React, { useEffect, useState } from 'react';
// import { Helmet } from 'react-helmet';
// import { Link, useParams } from 'react-router-dom';
// import Page from '@/components/builder/Page';
// import Header from '@/pages/builder/shared/Header';
// import Footer from '@/pages/builder/shared/Footer';
// import pb from '@/lib/pocketbaseClient';
// import { getProductByHandle, formatCurrency } from '@/api/EcommerceApi';
// import { useEcommerceCart } from '@/components/builder/blocks/EcommerceCart';
// import { Heart, Bone, PawPrint, Circle, Star } from 'lucide-react';
// import { PRODUCT_CONFIGS } from './customOrderConfig';

// const ICONS = { heart: Heart, bone: Bone, paw: PawPrint, circle: Circle, star: Star };

// const PAGE_STYLE = {
// 	'--font-primary': "'Young Serif', serif",
// 	'--font-secondary': "'Hanken Grotesk', sans-serif",
// };
// const FONTS_HREF =
// 	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

// function formatAUD(cents) {
// 	return `A$${(cents / 100).toFixed(2)}`;
// }

// function generateOrderRef(prefix) {
// 	const ts = Date.now().toString(36).toUpperCase();
// 	const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
// 	return `${prefix}-${ts}${rand}`;
// }

// function fieldDisplayValue(field, value) {
// 	if (field.type === 'choice') {
// 		const opt = (field.options || []).find((o) => o.id === value);
// 		return opt ? opt.label : '';
// 	}
// 	if (field.type === 'checkbox') return value ? 'Yes' : 'No';
// 	return value || '';
// }

// function ChoiceIcon({ option }) {
// 	if (option.swatch) {
// 		return <span className="pb-co__swatch" style={{ background: option.swatch }} />;
// 	}
// 	if (option.icon === 'oval') {
// 		return <span className="pb-co__oval" />;
// 	}
// 	const Icon = ICONS[option.icon];
// 	return Icon ? <Icon /> : null;
// }

// export default function CustomOrderPage() {
// 	const { productKey } = useParams();
// 	const config = PRODUCT_CONFIGS[productKey];

// 	const [step, setStep] = useState(1);
// 	const [values, setValues] = useState({});
// 	const [quantity, setQuantity] = useState(1);
// 	const [customerName, setCustomerName] = useState('');
// 	const [email, setEmail] = useState('');
// 	const [phone, setPhone] = useState('');
// 	const [formErrors, setFormErrors] = useState({});
// 	const [submitting, setSubmitting] = useState(false);
// 	const [submitError, setSubmitError] = useState('');
// 	const [orderRef, setOrderRef] = useState('');

// 	const [product, setProduct] = useState(null);
// 	const { addItem, closeCart, checkout, checkoutStatus } = useEcommerceCart();

// 	useEffect(() => {
// 		if (!config?.productId) {
// 			setProduct(null);
// 			return;
// 		}
// 		let cancelled = false;
// 		(async () => {
// 			try {
// 				const result = await getProductByHandle(config.productId);
// 				if (!cancelled) setProduct(result);
// 			} catch (err) {
// 				if (!cancelled) setProduct(null);
// 			}
// 		})();
// 		return () => { cancelled = true; };
// 	}, [config?.productId]);

// 	const variant = product?.variants?.[0];
// 	const unitCents = variant?.price_in_cents ?? product?.price_in_cents ?? config?.priceCents ?? 0;
// 	const currencyInfo = variant?.currency_info;
// 	const unitFormatted = variant?.price_formatted || product?.price_formatted || formatCurrency(unitCents, currencyInfo) || config?.priceLabel || '';

// 	if (!config) {
// 		return (
// 			<>
// 				<Helmet>
// 					<html lang="en" />
// 					<title>Order Not Found | Pet Bunting</title>
// 				</Helmet>
// 				<Page pageId="custom-order" locale="system" style={PAGE_STYLE} googleFontsHref={FONTS_HREF} customFontsCss="">
// 					<Header />
// 					<div className="page__blocks">
// 						<section className="pb-section pb-section--cream">
// 							<div className="pb-container pb-container--narrow" style={{ textAlign: 'center' }}>
// 								<h1 className="pb-h2">Order Not Found</h1>
// 								<p className="pb-body" style={{ marginBottom: 24 }}>We couldn't find that product.</p>
// 								<Link to="/shop" className="pb-btn pb-btn--primary">Back to Shop</Link>
// 							</div>
// 						</section>
// 						<Footer />
// 					</div>
// 				</Page>
// 			</>
// 		);
// 	}

// 	const totalSteps = config.steps.length + 1;
// 	const stepLabels = [...config.steps.map((s) => s.shortTitle), 'Review & Order'];
// 	const currentStepConfig = step <= config.steps.length ? config.steps[step - 1] : null;
// 	const isReview = step === totalSteps;

// 	function setValue(fieldId, value) {
// 		setValues((prev) => ({ ...prev, [fieldId]: value }));
// 	}

// 	function canAdvance() {
// 		if (isReview) return true;
// 		if (!currentStepConfig || !currentStepConfig.fields) return true;
// 		return currentStepConfig.fields.every((f) => !f.required || String(values[f.id] ?? '').trim());
// 	}

// 	function next() {
// 		if (!canAdvance()) return;
// 		setStep((s) => Math.min(totalSteps, s + 1));
// 		window.scrollTo({ top: 0, behavior: 'smooth' });
// 	}

// 	function back() {
// 		setStep((s) => Math.max(1, s - 1));
// 		window.scrollTo({ top: 0, behavior: 'smooth' });
// 	}

// 	function validateCustomer() {
// 		const errors = {};
// 		if (!customerName.trim()) errors.customerName = 'Please enter your full name.';
// 		if (!email.trim()) {
// 			errors.email = 'Please enter your email address.';
// 		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
// 			errors.email = 'Please enter a valid email address.';
// 		}
// 		if (phone.trim() && !/^[0-9 +()\-]{6,}$/.test(phone.trim())) {
// 			errors.phone = 'Please enter a valid contact number.';
// 		}
// 		setFormErrors(errors);
// 		return Object.keys(errors).length === 0;
// 	}

// 	async function placeOrder() {
// 		if (!validateCustomer()) return;
// 		setSubmitting(true);
// 		setSubmitError('');
// 		const ref = generateOrderRef(config.refPrefix);

// 		const selections = [];
// 		config.steps.forEach((s) => {
// 			(s.fields || []).forEach((f) => {
// 				selections.push({ label: f.label, value: fieldDisplayValue(f, values[f.id]) });
// 			});
// 		});

// 		const personalization = {
// 			product: config.title,
// 			price: config.priceLabel,
// 			quantity,
// 			selections,
// 			add_ons: values.add_message_card ? ['Personalised Message Card (+A$25.00)'] : [],
// 		};
// 		const instructions = values.instructions || '';

// 		try {
// 			await pb.collection('custom_orders').create({
// 				order_ref: ref,
// 				product_type: config.title,
// 				customer_name: customerName.trim(),
// 				email: email.trim(),
// 				phone: phone.trim(),
// 				quantity,
// 				personalization,
// 				instructions,
// 				status: 'pending',
// 				payment_status: 'pending_payment',
// 			});
// 		} catch (err) {
// 			setSubmitting(false);
// 			setSubmitError('We could not save your order details. Please try again.');
// 			return;
// 		}

// 		// When a matching store product exists, add it to the cart so the customer
// 		// pays through the same Hostinger checkout as the Custom Pet Photo Mug. The
// 		// personalisation details are already secured in the custom_orders record
// 		// above, linked to the cart by the order reference and email.
// 		if (product && variant) {
// 			addItem({
// 				id: product.id,
// 				variant_id: variant.id || product.id,
// 				variant_title: '',
// 				title: product.title,
// 				image: product.image || config.image,
// 				price_formatted: unitFormatted,
// 				price_amount: unitCents,
// 				currency: variant?.currency || product.currency,
// 				currency_info: currencyInfo,
// 				type: product?.type?.value,
// 				quantity,
// 				custom_fields: [],
// 			});
// 			closeCart();
// 		}

// 		setOrderRef(ref);
// 		setSubmitting(false);
// 		window.scrollTo({ top: 0, behavior: 'smooth' });
// 	}

// 	const totalDisplay = config.priceRange
// 		? `${config.priceLabel} × ${quantity}`
// 		: formatAUD(config.priceCents * quantity);

// 	return (
// 		<>
// 			<Helmet>
// 				<html lang="en" />
// 				<title>{config.title} — Personalise &amp; Order | Pet Bunting</title>
// 				<meta name="description" content={config.subtitle} />
// 			</Helmet>
// 			<Page pageId="custom-order" locale="system" style={PAGE_STYLE} googleFontsHref={FONTS_HREF} customFontsCss="">
// 				<Header />
// 				<div className="page__blocks">
// 					<section className="pb-section pb-section--cream" id="custom-order-builder">
// 						<div className="pb-container pb-container--narrow">
// 							<div className="pb-mug__head">
// 								<span className="pb-eyebrow">{config.eyebrow}</span>
// 								<h1 className="pb-h2">{config.title}</h1>
// 								<p className="pb-lead">{config.intro}</p>
// 								<p className="pb-mug__price" style={{ marginBottom: 0 }}>{config.priceLabel}</p>
// 							</div>

// 							{orderRef ? (
// 								<div className="pb-mug__confirmation">
// 									<div className="pb-mug__confirmation-icon" aria-hidden="true">&#10003;</div>
// 									{product && variant ? (
// 										<>
// 											<h2 className="pb-h3">Thank you for your order!</h2>
// 											<p className="pb-body">
// 												Your personalisation details have been received and your {config.title.toLowerCase()} has
// 												been added to your cart. Complete checkout to confirm payment and we'll begin crafting
// 												your order.
// 											</p>
// 											<div className="pb-mug__ref">
// 												<span className="pb-mug__ref-label">Order reference</span>
// 												<span className="pb-mug__ref-value">{orderRef}</span>
// 											</div>
// 											<p className="pb-mug__note">
// 												A copy of your personalisation has been saved with your order reference. Your selections
// 												are linked to your cart by your email address.
// 											</p>
// 											<div className="pb-btn-group pb-mug__confirmation-actions">
// 												<button
// 													type="button"
// 													className="pb-btn pb-btn--primary"
// 													disabled={checkoutStatus === 'loading'}
// 													onClick={() => checkout()}
// 												>
// 													{checkoutStatus === 'loading' ? 'Starting checkout…' : 'Proceed to Checkout'}
// 												</button>
// 												<Link to="/shop" className="pb-btn pb-btn--outline">Continue Shopping</Link>
// 											</div>
// 											{checkoutStatus === 'error' ? (
// 												<p className="pb-mug__error">Checkout could not start. You can complete payment from your cart.</p>
// 											) : null}
// 										</>
// 									) : (
// 										<>
// 											<h2 className="pb-h3">Thank you for your order request!</h2>
// 											<p className="pb-body">
// 												Your personalisation details have been received. Our team will review your
// 												selections and contact you shortly to confirm the details and arrange payment for
// 												your {config.title.toLowerCase()}.
// 											</p>
// 											<div className="pb-mug__ref">
// 												<span className="pb-mug__ref-label">Order reference</span>
// 												<span className="pb-mug__ref-value">{orderRef}</span>
// 											</div>
// 											<p className="pb-mug__note">
// 												A copy of your selections has been saved with your order reference. Keep this
// 												reference for any follow-up questions.
// 											</p>
// 											<div className="pb-btn-group pb-mug__confirmation-actions">
// 												<Link to="/shop" className="pb-btn pb-btn--primary">Continue Shopping</Link>
// 												<Link to="/contact" className="pb-btn pb-btn--outline">Contact Us</Link>
// 											</div>
// 										</>
// 									)}
// 								</div>
// 							) : (
// 								<>
// 									<ol className="pb-mug__stepper">
// 										{stepLabels.map((label, index) => {
// 											const n = index + 1;
// 											const stateClass = step === n ? 'pb-mug__step--active' : step > n ? 'pb-mug__step--done' : '';
// 											return (
// 												<li key={label} className={`pb-mug__step ${stateClass}`}>
// 													<span className="pb-mug__step-num">{step > n ? '✓' : n}</span>
// 													<span className="pb-mug__step-label">{label}</span>
// 												</li>
// 											);
// 										})}
// 									</ol>

// 									<div className="pb-mug__card">
// 										{!isReview && currentStepConfig ? (
// 											<div className="pb-mug__step-content">
// 												<h2 className="pb-h3 pb-mug__step-title">{currentStepConfig.title}</h2>
// 												{currentStepConfig.intro ? (
// 													<p className="pb-body pb-mug__step-intro">{currentStepConfig.intro}</p>
// 												) : null}

// 												{currentStepConfig.explore ? (
// 													<div className="pb-co__explore">
// 														<div className="pb-mug__product-media">
// 															<img src={config.image} alt={config.title} />
// 														</div>
// 														<div className="pb-co__explore-text" dangerouslySetInnerHTML={{ __html: currentStepConfig.explore }} />
// 													</div>
// 												) : null}

// 												{(currentStepConfig.fields || []).map((field) => {
// 													if (field.type === 'choice') {
// 														return (
// 															<div key={field.id} className="pb-mug__field">
// 																<label className="pb-mug__field-label">
// 																	{field.label}{field.required ? <span className="pb-mug__req"> *</span> : null}
// 																</label>
// 																<div className="pb-mug__designs">
// 																	{field.options.map((opt) => (
// 																		<button
// 																			key={opt.id}
// 																			type="button"
// 																			className={`pb-mug__design ${values[field.id] === opt.id ? 'pb-mug__design--selected' : ''}`}
// 																			onClick={() => setValue(field.id, opt.id)}
// 																		>
// 																			<div className="pb-mug__design-media pb-co__choice-media">
// 																				<span className="pb-co__choice-icon"><ChoiceIcon option={opt} /></span>
// 																				{values[field.id] === opt.id ? (
// 																					<span className="pb-mug__design-check" aria-hidden="true">✓</span>
// 																				) : null}
// 																			</div>
// 																			<div className="pb-mug__design-body">
// 																				<span className="pb-mug__design-title">{opt.label}</span>
// 																			</div>
// 																		</button>
// 																	))}
// 																</div>
// 															</div>
// 														);
// 													}
// 													if (field.type === 'textarea') {
// 														return (
// 															<div key={field.id} className="pb-mug__field">
// 																<label className="pb-mug__field-label" htmlFor={field.id}>
// 																	{field.label}{field.required ? <span className="pb-mug__req"> *</span> : null}
// 																</label>
// 																<textarea
// 																	id={field.id}
// 																	className="pb-mug__textarea"
// 																	maxLength={field.maxLength || 500}
// 																	rows={4}
// 																	value={values[field.id] || ''}
// 																	placeholder={field.placeholder || ''}
// 																	onChange={(e) => setValue(field.id, e.target.value)}
// 																/>
// 															</div>
// 														);
// 													}
// 													if (field.type === 'checkbox') {
// 														return (
// 															<div key={field.id} className="pb-co__check-row">
// 																<label className="pb-co__check">
// 																	<input
// 																		type="checkbox"
// 																		checked={!!values[field.id]}
// 																		onChange={(e) => setValue(field.id, e.target.checked)}
// 																	/>
// 																	<span>{field.label}</span>
// 																</label>
// 																{field.helper ? <p className="pb-co__check-helper">{field.helper}</p> : null}
// 															</div>
// 														);
// 													}
// 													return (
// 														<div key={field.id} className="pb-mug__field">
// 															<label className="pb-mug__field-label" htmlFor={field.id}>
// 																{field.label}{field.required ? <span className="pb-mug__req"> *</span> : null}
// 															</label>
// 															<input
// 																id={field.id}
// 																className="pb-mug__input"
// 																type="text"
// 																maxLength={field.maxLength || 120}
// 																value={values[field.id] || ''}
// 																placeholder={field.placeholder || ''}
// 																onChange={(e) => setValue(field.id, e.target.value)}
// 															/>
// 														</div>
// 													);
// 												})}
// 											</div>
// 										) : null}

// 										{isReview ? (
// 											<div className="pb-mug__step-content">
// 												<h2 className="pb-h3 pb-mug__step-title">{`Step ${totalSteps} — Review & Place Your Order`}</h2>
// 												<div className="pb-mug__summary">
// 													<div className="pb-mug__summary-row">
// 														<div className="pb-mug__summary-photo">
// 															<img src={config.image} alt={config.title} />
// 														</div>
// 														<div className="pb-mug__summary-details">
// 															<dl className="pb-mug__summary-list">
// 																<div><dt>Product</dt><dd>{config.title}</dd></div>
// 																{config.steps.flatMap((s) => (s.fields || [])
// 																	.filter((f) => f.type !== 'checkbox')
// 																	.map((f) => (
// 																		<div key={f.id}><dt>{f.label}</dt><dd>{fieldDisplayValue(f, values[f.id]) || '—'}</dd></div>
// 																	)))}
// 																{config.steps.some((s) => (s.fields || []).some((f) => f.type === 'checkbox' && values[f.id])) ? (
// 																	<div><dt>Add-ons</dt><dd>Personalised Message Card (+A$25.00)</dd></div>
// 																) : null}
// 																<div><dt>Quantity</dt><dd>{quantity}</dd></div>
// 																<div><dt>Unit price</dt><dd>{config.priceLabel}</dd></div>
// 																<div className="pb-mug__summary-total"><dt>Total</dt><dd>{totalDisplay}</dd></div>
// 															</dl>
// 														</div>
// 													</div>
// 												</div>

// 												<div className="pb-mug__qty" style={{ marginTop: 8, marginBottom: 24 }}>
// 													<span className="pb-mug__field-label">Quantity</span>
// 													<div className="pb-mug__qty-controls">
// 														<button type="button" className="pb-mug__qty-btn" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
// 														<span className="pb-mug__qty-value">{quantity}</span>
// 														<button type="button" className="pb-mug__qty-btn" onClick={() => setQuantity((q) => Math.min(50, q + 1))} aria-label="Increase quantity">+</button>
// 													</div>
// 												</div>

// 												<div className="pb-mug__customer">
// 													<h3 className="pb-mug__customer-title">Your contact details</h3>
// 													<p className="pb-body pb-mug__step-intro">
// 														We use these to confirm your order and arrange payment.
// 													</p>
// 													<div className="pb-mug__customer-grid">
// 														<div className="pb-mug__field">
// 															<label className="pb-mug__field-label" htmlFor="co-name">Full name <span className="pb-mug__req">*</span></label>
// 															<input id="co-name" className="pb-mug__input" type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
// 															{formErrors.customerName ? <p className="pb-mug__field-error">{formErrors.customerName}</p> : null}
// 														</div>
// 														<div className="pb-mug__field">
// 															<label className="pb-mug__field-label" htmlFor="co-email">Email address <span className="pb-mug__req">*</span></label>
// 															<input id="co-email" className="pb-mug__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
// 															{formErrors.email ? <p className="pb-mug__field-error">{formErrors.email}</p> : null}
// 														</div>
// 														<div className="pb-mug__field">
// 															<label className="pb-mug__field-label" htmlFor="co-phone">Contact number</label>
// 															<input id="co-phone" className="pb-mug__input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
// 															{formErrors.phone ? <p className="pb-mug__field-error">{formErrors.phone}</p> : null}
// 														</div>
// 													</div>
// 												</div>

// 												{submitError ? <p className="pb-mug__error">{submitError}</p> : null}

// 												<div className="pb-mug__nav">
// 													<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
// 													<button type="button" className="pb-btn pb-btn--primary" disabled={submitting} onClick={placeOrder}>
// 														{submitting ? 'Saving your order…' : (product && variant ? 'Place Order & Add to Cart' : 'Place Order Request')}
// 													</button>
// 												</div>
// 											</div>
// 										) : null}

// 										{!isReview ? (
// 											<div className="pb-mug__nav">
// 												{step > 1 ? (
// 													<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
// 												) : <span />}
// 												<button type="button" className="pb-btn pb-btn--primary" disabled={!canAdvance()} onClick={next}>Continue</button>
// 											</div>
// 										) : null}
// 									</div>
// 								</>
// 							)}
// 						</div>
// 					</section>
// 					<Footer />
// 				</div>
// 			</Page>
// 		</>
// 	);
// }


import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import Footer from '@/pages/builder/shared/Footer';
import pb from '@/lib/pocketbaseClient';
import { getProductByHandle, formatCurrency } from '@/api/EcommerceApi';
import { useEcommerceCart } from '@/components/builder/blocks/EcommerceCart';
import { Heart, Bone, PawPrint, Circle, Star } from 'lucide-react';
import { PRODUCT_CONFIGS } from './customOrderConfig';
import { useOrderIntent } from '@/components/builder/useOrderIntent';

const ICONS = { heart: Heart, bone: Bone, paw: PawPrint, circle: Circle, star: Star };

const PAGE_STYLE = {
	'--font-primary': "'Young Serif', serif",
	'--font-secondary': "'Hanken Grotesk', sans-serif",
};
const FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

function formatAUD(cents) {
	return `A$${(cents / 100).toFixed(2)}`;
}

function generateOrderRef(prefix) {
	const ts = Date.now().toString(36).toUpperCase();
	const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `${prefix}-${ts}${rand}`;
}

function fieldDisplayValue(field, value) {
	if (field.type === 'choice') {
		const opt = (field.options || []).find((o) => o.id === value);
		return opt ? opt.label : '';
	}
	if (field.type === 'checkbox') return value ? 'Yes' : 'No';
	return value || '';
}

function ChoiceIcon({ option }) {
	if (option.swatch) {
		return <span className="pb-co__swatch" style={{ background: option.swatch }} />;
	}
	if (option.icon === 'oval') {
		return <span className="pb-co__oval" />;
	}
	const Icon = ICONS[option.icon];
	return Icon ? <Icon /> : null;
}

export default function CustomOrderPage() {
	const { productKey } = useParams();
	const navigate = useNavigate();
	const intent = useOrderIntent();
	const config = PRODUCT_CONFIGS[productKey];

	const [step, setStep] = useState(1);
	const [values, setValues] = useState({});
	const [quantity, setQuantity] = useState(1);
	const [customerName, setCustomerName] = useState('');
	const [email, setEmail] = useState('');
	const [phone, setPhone] = useState('');
	const [formErrors, setFormErrors] = useState({});
	const [submitting, setSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState('');
	const [orderRef, setOrderRef] = useState('');

	const [product, setProduct] = useState(null);
	const { addItem, closeCart, checkout, checkoutStatus } = useEcommerceCart();

	useEffect(() => {
		if (!config?.productId) {
			setProduct(null);
			return;
		}
		let cancelled = false;
		(async () => {
			try {
				const result = await getProductByHandle(config.productId);
				if (!cancelled) setProduct(result);
			} catch (err) {
				if (!cancelled) setProduct(null);
			}
		})();
		return () => { cancelled = true; };
	}, [config?.productId]);

	const variant = product?.variants?.[0];
	const unitCents = variant?.price_in_cents ?? product?.price_in_cents ?? config?.priceCents ?? 0;
	const currencyInfo = variant?.currency_info;
	const unitFormatted = variant?.price_formatted || product?.price_formatted || formatCurrency(unitCents, currencyInfo) || config?.priceLabel || '';

	if (!config) {
		return (
			<>
				<Helmet>
					<html lang="en" />
					<title>Order Not Found | Pet Bunting</title>
				</Helmet>
				<Page pageId="custom-order" locale="system" style={PAGE_STYLE} googleFontsHref={FONTS_HREF} customFontsCss="">
					<Header />
					<div className="page__blocks">
						<section className="pb-section pb-section--cream">
							<div className="pb-container pb-container--narrow" style={{ textAlign: 'center' }}>
								<h1 className="pb-h2">Order Not Found</h1>
								<p className="pb-body" style={{ marginBottom: 24 }}>We couldn't find that product.</p>
								<Link to="/shop" className="pb-btn pb-btn--primary">Back to Shop</Link>
							</div>
						</section>
						<Footer />
					</div>
				</Page>
			</>
		);
	}

	const totalSteps = config.steps.length + 1;
	const stepLabels = [...config.steps.map((s) => s.shortTitle), 'Review & Order'];
	const currentStepConfig = step <= config.steps.length ? config.steps[step - 1] : null;
	const isReview = step === totalSteps;

	function setValue(fieldId, value) {
		setValues((prev) => ({ ...prev, [fieldId]: value }));
	}

	function canAdvance() {
		if (isReview) return true;
		if (!currentStepConfig || !currentStepConfig.fields) return true;
		return currentStepConfig.fields.every((f) => !f.required || String(values[f.id] ?? '').trim());
	}

	function next() {
		if (!canAdvance()) return;
		setStep((s) => Math.min(totalSteps, s + 1));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	function back() {
		setStep((s) => Math.max(1, s - 1));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	function validateCustomer() {
		const errors = {};
		if (!customerName.trim()) errors.customerName = 'Please enter your full name.';
		if (!email.trim()) {
			errors.email = 'Please enter your email address.';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			errors.email = 'Please enter a valid email address.';
		}
		if (phone.trim() && !/^[0-9 +()\-]{6,}$/.test(phone.trim())) {
			errors.phone = 'Please enter a valid contact number.';
		}
		setFormErrors(errors);
		return Object.keys(errors).length === 0;
	}

	async function placeOrder() {
		if (!validateCustomer()) return;
		setSubmitting(true);
		setSubmitError('');
		const ref = generateOrderRef(config.refPrefix);

		const selections = [];
		config.steps.forEach((s) => {
			(s.fields || []).forEach((f) => {
				selections.push({ label: f.label, value: fieldDisplayValue(f, values[f.id]) });
			});
		});

		const personalization = {
			product: config.title,
			price: config.priceLabel,
			quantity,
			selections,
			add_ons: values.add_message_card ? ['Personalised Message Card (+A$25.00)'] : [],
		};
		const instructions = values.instructions || '';

		try {
			await pb.collection('custom_orders').create({
				order_ref: ref,
				product_type: config.title,
				customer_name: customerName.trim(),
				email: email.trim(),
				phone: phone.trim(),
				quantity,
				personalization,
				instructions,
				status: 'pending',
				payment_status: 'pending_payment',
			});
		} catch (err) {
			setSubmitting(false);
			setSubmitError('We could not save your order details. Please try again.');
			return;
		}

		// When a matching store product exists, add it to the cart so the customer
		// pays through the same Hostinger checkout as the Custom Pet Photo Mug. The
		// personalisation details are already secured in the custom_orders record
		// above, linked to the cart by the order reference and email.
		if (product && variant) {
			addItem({
				id: product.id,
				variant_id: variant.id || product.id,
				variant_title: '',
				title: product.title,
				image: product.image || config.image,
				price_formatted: unitFormatted,
				price_amount: unitCents,
				currency: variant?.currency || product.currency,
				currency_info: currencyInfo,
				type: product?.type?.value,
				quantity,
				custom_fields: [],
				// Unique per personalised order so two different personalisations of
				// the same product stay on separate cart lines and can be linked
				// back to their custom_orders record.
				order_ref: ref,
				pet_name: String(values.pet_name || '').trim(),
				instructions,
				photo_refs: [{ kind: 'custom_order', order_ref: ref }],
			});
			if (intent === 'cart') {
				// "Add to Cart": personalisation is complete and saved. Go back to the
				// shop with the cart drawer open (addItem opens it).
				setSubmitting(false);
				navigate('/shop');
				return;
			}
			closeCart();
		}

		setOrderRef(ref);
		setSubmitting(false);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	const totalDisplay = config.priceRange
		? `${config.priceLabel} × ${quantity}`
		: formatAUD(config.priceCents * quantity);

	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>{config.title} — Personalise &amp; Order | Pet Bunting</title>
				<meta name="description" content={config.subtitle} />
			</Helmet>
			<Page pageId="custom-order" locale="system" style={PAGE_STYLE} googleFontsHref={FONTS_HREF} customFontsCss="">
				<Header />
				<div className="page__blocks">
					<section className="pb-section pb-section--cream" id="custom-order-builder">
						<div className="pb-container pb-container--narrow">
							<div className="pb-mug__head">
								<span className="pb-eyebrow">{config.eyebrow}</span>
								<h1 className="pb-h2">{config.title}</h1>
								<p className="pb-lead">{config.intro}</p>
								<p className="pb-mug__price" style={{ marginBottom: 0 }}>{config.priceLabel}</p>
							</div>

							{orderRef ? (
								<div className="pb-mug__confirmation">
									<div className="pb-mug__confirmation-icon" aria-hidden="true">&#10003;</div>
									{product && variant ? (
										<>
											<h2 className="pb-h3">Thank you for your order!</h2>
											<p className="pb-body">
												Your personalisation details have been received and your {config.title.toLowerCase()} has
												been added to your cart. Complete checkout to confirm payment and we'll begin crafting
												your order.
											</p>
											<div className="pb-mug__ref">
												<span className="pb-mug__ref-label">Order reference</span>
												<span className="pb-mug__ref-value">{orderRef}</span>
											</div>
											<p className="pb-mug__note">
												A copy of your personalisation has been saved with your order reference. Your selections
												are linked to your cart by your email address.
											</p>
											<div className="pb-btn-group pb-mug__confirmation-actions">
												<button
													type="button"
													className="pb-btn pb-btn--primary"
													disabled={checkoutStatus === 'loading'}
													onClick={() => checkout()}
												>
													{checkoutStatus === 'loading' ? 'Starting checkout…' : 'Proceed to Checkout'}
												</button>
												<Link to="/shop" className="pb-btn pb-btn--outline">Continue Shopping</Link>
											</div>
											{checkoutStatus === 'error' ? (
												<p className="pb-mug__error">Checkout could not start. You can complete payment from your cart.</p>
											) : null}
										</>
									) : (
										<>
											<h2 className="pb-h3">Thank you for your order request!</h2>
											<p className="pb-body">
												Your personalisation details have been received. Our team will review your
												selections and contact you shortly to confirm the details and arrange payment for
												your {config.title.toLowerCase()}.
											</p>
											<div className="pb-mug__ref">
												<span className="pb-mug__ref-label">Order reference</span>
												<span className="pb-mug__ref-value">{orderRef}</span>
											</div>
											<p className="pb-mug__note">
												A copy of your selections has been saved with your order reference. Keep this
												reference for any follow-up questions.
											</p>
											<div className="pb-btn-group pb-mug__confirmation-actions">
												<Link to="/shop" className="pb-btn pb-btn--primary">Continue Shopping</Link>
												<Link to="/contact" className="pb-btn pb-btn--outline">Contact Us</Link>
											</div>
										</>
									)}
								</div>
							) : (
								<>
									<ol className="pb-mug__stepper">
										{stepLabels.map((label, index) => {
											const n = index + 1;
											const stateClass = step === n ? 'pb-mug__step--active' : step > n ? 'pb-mug__step--done' : '';
											return (
												<li key={label} className={`pb-mug__step ${stateClass}`}>
													<span className="pb-mug__step-num">{step > n ? '✓' : n}</span>
													<span className="pb-mug__step-label">{label}</span>
												</li>
											);
										})}
									</ol>

									<div className="pb-mug__card">
										{!isReview && currentStepConfig ? (
											<div className="pb-mug__step-content">
												<h2 className="pb-h3 pb-mug__step-title">{currentStepConfig.title}</h2>
												{currentStepConfig.intro ? (
													<p className="pb-body pb-mug__step-intro">{currentStepConfig.intro}</p>
												) : null}

												{currentStepConfig.explore ? (
													<div className="pb-co__explore">
														<div className="pb-mug__product-media">
															<img src={config.image} alt={config.title} />
														</div>
														<div className="pb-co__explore-text" dangerouslySetInnerHTML={{ __html: currentStepConfig.explore }} />
													</div>
												) : null}

												{(currentStepConfig.fields || []).map((field) => {
													if (field.type === 'choice') {
														return (
															<div key={field.id} className="pb-mug__field">
																<label className="pb-mug__field-label">
																	{field.label}{field.required ? <span className="pb-mug__req"> *</span> : null}
																</label>
																<div className="pb-mug__designs">
																	{field.options.map((opt) => (
																		<button
																			key={opt.id}
																			type="button"
																			className={`pb-mug__design ${values[field.id] === opt.id ? 'pb-mug__design--selected' : ''}`}
																			onClick={() => setValue(field.id, opt.id)}
																		>
																			<div className="pb-mug__design-media pb-co__choice-media">
																				<span className="pb-co__choice-icon"><ChoiceIcon option={opt} /></span>
																				{values[field.id] === opt.id ? (
																					<span className="pb-mug__design-check" aria-hidden="true">✓</span>
																				) : null}
																			</div>
																			<div className="pb-mug__design-body">
																				<span className="pb-mug__design-title">{opt.label}</span>
																			</div>
																		</button>
																	))}
																</div>
															</div>
														);
													}
													if (field.type === 'textarea') {
														return (
															<div key={field.id} className="pb-mug__field">
																<label className="pb-mug__field-label" htmlFor={field.id}>
																	{field.label}{field.required ? <span className="pb-mug__req"> *</span> : null}
																</label>
																<textarea
																	id={field.id}
																	className="pb-mug__textarea"
																	maxLength={field.maxLength || 500}
																	rows={4}
																	value={values[field.id] || ''}
																	placeholder={field.placeholder || ''}
																	onChange={(e) => setValue(field.id, e.target.value)}
																/>
															</div>
														);
													}
													if (field.type === 'checkbox') {
														return (
															<div key={field.id} className="pb-co__check-row">
																<label className="pb-co__check">
																	<input
																		type="checkbox"
																		checked={!!values[field.id]}
																		onChange={(e) => setValue(field.id, e.target.checked)}
																	/>
																	<span>{field.label}</span>
																</label>
																{field.helper ? <p className="pb-co__check-helper">{field.helper}</p> : null}
															</div>
														);
													}
													return (
														<div key={field.id} className="pb-mug__field">
															<label className="pb-mug__field-label" htmlFor={field.id}>
																{field.label}{field.required ? <span className="pb-mug__req"> *</span> : null}
															</label>
															<input
																id={field.id}
																className="pb-mug__input"
																type="text"
																maxLength={field.maxLength || 120}
																value={values[field.id] || ''}
																placeholder={field.placeholder || ''}
																onChange={(e) => setValue(field.id, e.target.value)}
															/>
														</div>
													);
												})}
											</div>
										) : null}

										{isReview ? (
											<div className="pb-mug__step-content">
												<h2 className="pb-h3 pb-mug__step-title">{`Step ${totalSteps} — Review & Place Your Order`}</h2>
												<div className="pb-mug__summary">
													<div className="pb-mug__summary-row">
														<div className="pb-mug__summary-photo">
															<img src={config.image} alt={config.title} />
														</div>
														<div className="pb-mug__summary-details">
															<dl className="pb-mug__summary-list">
																<div><dt>Product</dt><dd>{config.title}</dd></div>
																{config.steps.flatMap((s) => (s.fields || [])
																	.filter((f) => f.type !== 'checkbox')
																	.map((f) => (
																		<div key={f.id}><dt>{f.label}</dt><dd>{fieldDisplayValue(f, values[f.id]) || '—'}</dd></div>
																	)))}
																{config.steps.some((s) => (s.fields || []).some((f) => f.type === 'checkbox' && values[f.id])) ? (
																	<div><dt>Add-ons</dt><dd>Personalised Message Card (+A$25.00)</dd></div>
																) : null}
																<div><dt>Quantity</dt><dd>{quantity}</dd></div>
																<div><dt>Unit price</dt><dd>{config.priceLabel}</dd></div>
																<div className="pb-mug__summary-total"><dt>Total</dt><dd>{totalDisplay}</dd></div>
															</dl>
														</div>
													</div>
												</div>

												<div className="pb-mug__qty" style={{ marginTop: 8, marginBottom: 24 }}>
													<span className="pb-mug__field-label">Quantity</span>
													<div className="pb-mug__qty-controls">
														<button type="button" className="pb-mug__qty-btn" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
														<span className="pb-mug__qty-value">{quantity}</span>
														<button type="button" className="pb-mug__qty-btn" onClick={() => setQuantity((q) => Math.min(50, q + 1))} aria-label="Increase quantity">+</button>
													</div>
												</div>

												<div className="pb-mug__customer">
													<h3 className="pb-mug__customer-title">Your contact details</h3>
													<p className="pb-body pb-mug__step-intro">
														We use these to confirm your order and arrange payment.
													</p>
													<div className="pb-mug__customer-grid">
														<div className="pb-mug__field">
															<label className="pb-mug__field-label" htmlFor="co-name">Full name <span className="pb-mug__req">*</span></label>
															<input id="co-name" className="pb-mug__input" type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
															{formErrors.customerName ? <p className="pb-mug__field-error">{formErrors.customerName}</p> : null}
														</div>
														<div className="pb-mug__field">
															<label className="pb-mug__field-label" htmlFor="co-email">Email address <span className="pb-mug__req">*</span></label>
															<input id="co-email" className="pb-mug__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
															{formErrors.email ? <p className="pb-mug__field-error">{formErrors.email}</p> : null}
														</div>
														<div className="pb-mug__field">
															<label className="pb-mug__field-label" htmlFor="co-phone">Contact number</label>
															<input id="co-phone" className="pb-mug__input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
															{formErrors.phone ? <p className="pb-mug__field-error">{formErrors.phone}</p> : null}
														</div>
													</div>
												</div>

												{submitError ? <p className="pb-mug__error">{submitError}</p> : null}

												<div className="pb-mug__nav">
													<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
													<button type="button" className="pb-btn pb-btn--primary" disabled={submitting} onClick={placeOrder}>
														{submitting ? 'Saving your order…' : (product && variant ? 'Place Order & Add to Cart' : 'Place Order Request')}
													</button>
												</div>
											</div>
										) : null}

										{!isReview ? (
											<div className="pb-mug__nav">
												{step > 1 ? (
													<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
												) : <span />}
												<button type="button" className="pb-btn pb-btn--primary" disabled={!canAdvance()} onClick={next}>Continue</button>
											</div>
										) : null}
									</div>
								</>
							)}
						</div>
					</section>
					<Footer />
				</div>
			</Page>
		</>
	);
}
