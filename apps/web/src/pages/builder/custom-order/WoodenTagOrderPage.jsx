// import React, { useEffect, useMemo, useState } from 'react';
// import { Helmet } from 'react-helmet';
// import { Link, useSearchParams } from 'react-router-dom';
// import Page from '@/components/builder/Page';
// import Header from '@/pages/builder/shared/Header';
// import Footer from '@/pages/builder/shared/Footer';
// import pb from '@/lib/pocketbaseClient';

// const PAGE_STYLE = {
// 	'--font-primary': "'Young Serif', serif",
// 	'--font-secondary': "'Hanken Grotesk', sans-serif",
// };
// const FONTS_HREF =
// 	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

// const PRICE_CENTS = 2500;
// const PRICE_LABEL = 'A$25.00';
// const GALLERY_KEY = 'wooden-tags';
// const REF_PREFIX = 'PB-WOOD';

// function formatAUD(cents) {
// 	return `A$${(cents / 100).toFixed(2)}`;
// }

// function generateOrderRef() {
// 	const ts = Date.now().toString(36).toUpperCase();
// 	const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
// 	return `${REF_PREFIX}-${ts}${rand}`;
// }

// function getImgSrc(record) {
// 	if (record && record.image_file) {
// 		return pb.files.getUrl(record, record.image_file);
// 	}
// 	return record ? record.image_url || '' : '';
// }

// const STEP_LABELS = ['Choose Tag', 'Personalise', 'Review & Submit'];

// export default function WoodenTagOrderPage() {
// 	const [searchParams] = useSearchParams();
// 	const preselectId = searchParams.get('design') || '';

// 	const [step, setStep] = useState(1);
// 	const [designs, setDesigns] = useState([]);
// 	const [loadingDesigns, setLoadingDesigns] = useState(true);
// 	const [designsError, setDesignsError] = useState(null);
// 	const [selectedDesignId, setSelectedDesignId] = useState(preselectId);

// 	const [petName, setPetName] = useState('');
// 	const [frontText, setFrontText] = useState('');
// 	const [backText, setBackText] = useState('');
// 	const [contactNumber, setContactNumber] = useState('');
// 	const [instructions, setInstructions] = useState('');

// 	const [quantity, setQuantity] = useState(1);
// 	const [customerName, setCustomerName] = useState('');
// 	const [email, setEmail] = useState('');
// 	const [phone, setPhone] = useState('');
// 	const [formErrors, setFormErrors] = useState({});
// 	const [submitting, setSubmitting] = useState(false);
// 	const [submitError, setSubmitError] = useState('');
// 	const [orderRef, setOrderRef] = useState('');

// 	// Load the real wooden-tag gallery photographs as selectable designs.
// 	useEffect(() => {
// 		let cancelled = false;
// 		setLoadingDesigns(true);
// 		setDesignsError(null);
// 		(async () => {
// 			try {
// 				const records = await pb.collection('gallery_images').getFullList({
// 					filter: `collection_key = "${GALLERY_KEY}"`,
// 					sort: 'sort_order,created',
// 				});
// 				if (!cancelled) setDesigns(records);
// 			} catch (e) {
// 				if (!cancelled) setDesignsError(e);
// 			} finally {
// 				if (!cancelled) setLoadingDesigns(false);
// 			}
// 		})();
// 		return () => {
// 			cancelled = true;
// 		};
// 	}, []);

// 	// If a design was preselected from the gallery URL, validate it exists once loaded.
// 	useEffect(() => {
// 		if (!designs.length || !preselectId) return;
// 		const exists = designs.some((d) => d.id === preselectId);
// 		if (!exists) setSelectedDesignId('');
// 	}, [designs, preselectId]);

// 	const selectedDesign = useMemo(
// 		() => designs.find((d) => d.id === selectedDesignId) || null,
// 		[designs, selectedDesignId],
// 	);

// 	const totalSteps = STEP_LABELS.length;
// 	const isReview = step === totalSteps;

// 	function canAdvance() {
// 		if (step === 1) return Boolean(selectedDesignId);
// 		if (isReview) return true;
// 		if (step === 2) {
// 			return Boolean(petName.trim()) && Boolean(frontText.trim());
// 		}
// 		return true;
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
// 		const ref = generateOrderRef();

// 		const personalization = {
// 			product: 'Custom Wooden Pet Name Tag',
// 			price: PRICE_LABEL,
// 			quantity,
// 			selected_design: selectedDesign
// 				? {
// 						id: selectedDesign.id,
// 						title: selectedDesign.title || '',
// 						image_url: getImgSrc(selectedDesign),
// 					}
// 				: null,
// 			selections: [
// 				{ label: "Pet's Name", value: petName.trim() },
// 				{ label: 'Front-side engraving', value: frontText.trim() },
// 				{ label: 'Back-side engraving (optional)', value: backText.trim() || '—' },
// 				{ label: "Owner's Contact Number (optional)", value: contactNumber.trim() || '—' },
// 			],
// 		};

// 		try {
// 			await pb.collection('custom_orders').create({
// 				order_ref: ref,
// 				product_type: 'Custom Wooden Pet Name Tag',
// 				customer_name: customerName.trim(),
// 				email: email.trim(),
// 				phone: phone.trim(),
// 				quantity,
// 				personalization,
// 				instructions: instructions.trim(),
// 				status: 'pending',
// 				payment_status: 'pending_payment',
// 			});
// 		} catch (err) {
// 			setSubmitting(false);
// 			setSubmitError('We could not save your order details. Please try again.');
// 			return;
// 		}

// 		setOrderRef(ref);
// 		setSubmitting(false);
// 		window.scrollTo({ top: 0, behavior: 'smooth' });
// 	}

// 	const totalDisplay = formatAUD(PRICE_CENTS * quantity);

// 	return (
// 		<>
// 			<Helmet>
// 				<html lang="en" />
// 				<title>Custom Wooden Pet Name Tag — Personalise &amp; Order | Pet Bunting</title>
// 				<meta
// 					name="description"
// 					content="Design your personalised wooden pet name tag. Choose a design from our collection, add your pet's details and review your personalisation before placing your order."
// 				/>
// 			</Helmet>
// 			<Page pageId="custom-order" locale="system" style={PAGE_STYLE} googleFontsHref={FONTS_HREF} customFontsCss="">
// 				<Header />
// 				<div className="page__blocks">
// 					<section className="pb-section pb-section--cream" id="wooden-tag-builder">
// 						<div className="pb-container pb-container--narrow">
// 							<div className="pb-mug__head">
// 								<span className="pb-eyebrow">Personalised Wooden Tags</span>
// 								<h1 className="pb-h2">Custom Wooden Pet Name Tag</h1>
// 								<p className="pb-lead">
// 									Choose a wooden tag design from our collection, add your pet's details and review
// 									your personalisation before placing your order. Each tag is hand-crafted from natural
// 									timber and engraved to order.
// 								</p>
// 								<p className="pb-mug__price" style={{ marginBottom: 0 }}>{PRICE_LABEL}</p>
// 							</div>

// 							{orderRef ? (
// 								<div className="pb-mug__confirmation">
// 									<div className="pb-mug__confirmation-icon" aria-hidden="true">&#10003;</div>
// 									<h2 className="pb-h3">Thank you for your order request!</h2>
// 									<p className="pb-body">
// 										Your personalisation details have been received, including your selected tag design,
// 										your pet's name and engraving details. Our team will review your selections and
// 										contact you shortly to confirm the details and arrange payment for your wooden tag.
// 									</p>
// 									<div className="pb-mug__ref">
// 										<span className="pb-mug__ref-label">Order reference</span>
// 										<span className="pb-mug__ref-value">{orderRef}</span>
// 									</div>
// 									<p className="pb-mug__note">
// 										A copy of your selections — including the chosen design photograph — has been saved
// 										with your order reference. Keep this reference for any follow-up questions.
// 									</p>
// 									<div className="pb-wt__cart-notice">
// 										<strong>Online cart checkout for personalised wooden tags is coming soon.</strong>
// 										<span>
// 											Your personalisation is securely saved with this order reference. Adding a
// 											personalised wooden tag directly to the online shopping cart is not yet
// 											available while we verify that customisation details stay correctly linked to
// 											each cart item. Please complete your order request above and our team will
// 											confirm payment arrangements with you.
// 										</span>
// 									</div>
// 									<div className="pb-btn-group pb-mug__confirmation-actions">
// 										<Link to="/shop" className="pb-btn pb-btn--primary">Continue Shopping</Link>
// 										<Link to="/contact" className="pb-btn pb-btn--outline">Contact Us</Link>
// 									</div>
// 								</div>
// 							) : (
// 								<>
// 									<ol className="pb-mug__stepper">
// 										{STEP_LABELS.map((label, index) => {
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
// 										{step === 1 ? (
// 											<div className="pb-mug__step-content">
// 												<h2 className="pb-h3 pb-mug__step-title">Step 1 — Choose Your Wooden Tag</h2>
// 												<p className="pb-body pb-mug__step-intro">
// 													Select a wooden tag design from our engraved collection below. These are real
// 													examples of the tags we craft — your selection helps our team understand the
// 													style and shape you'd like. We'll confirm the exact engraving with you before
// 													making your tag.
// 												</p>

// 												{loadingDesigns ? (
// 													<p className="pb-mug__empty">Loading tag designs…</p>
// 												) : designsError ? (
// 													<p className="pb-mug__empty">
// 														We couldn't load the tag designs right now. Please try again shortly, or{' '}
// 														<Link to="/engraved-wooden-pet-tags">browse the collection</Link>.
// 													</p>
// 												) : designs.length === 0 ? (
// 													<p className="pb-mug__empty">
// 														Tag designs are being prepared.{' '}
// 														<Link to="/contact">Contact us</Link> to enquire about available designs.
// 													</p>
// 												) : (
// 													<div className="pb-mug__designs pb-wt__designs">
// 														{designs.map((design) => {
// 															const isSelected = selectedDesignId === design.id;
// 															return (
// 																<button
// 																	key={design.id}
// 																	type="button"
// 																	className={`pb-mug__design pb-wt__design ${isSelected ? 'pb-mug__design--selected' : ''}`}
// 																	onClick={() => setSelectedDesignId(design.id)}
// 																>
// 																	<div className="pb-mug__design-media pb-wt__design-media">
// 																		<img
// 																			src={getImgSrc(design)}
// 																			alt={design.alt_text || design.title || 'Wooden pet tag design'}
// 																			loading="lazy"
// 																		/>
// 																		{isSelected ? (
// 																			<span className="pb-mug__design-check" aria-hidden="true">✓</span>
// 																		) : null}
// 																	</div>
// 																	<div className="pb-mug__design-body">
// 																		<span className="pb-mug__design-title">
// 																			{design.title || 'Wooden Tag'}
// 																		</span>
// 																	</div>
// 																</button>
// 															);
// 														})}
// 													</div>
// 												)}

// 												{selectedDesign ? (
// 													<p className="pb-wt__selected-note">
// 														Selected: <strong>{selectedDesign.title || 'Wooden Tag'}</strong>
// 													</p>
// 												) : null}

// 												<p className="pb-body pb-mug__step-intro" style={{ marginTop: 20 }}>
// 													Prefer to browse the full gallery first?{' '}
// 													<Link to="/engraved-wooden-pet-tags">View the Engraved Wooden Tags collection</Link>{' '}
// 													and choose a design from there.
// 												</p>
// 											</div>
// 										) : null}

// 										{step === 2 ? (
// 											<div className="pb-mug__step-content">
// 												<h2 className="pb-h3 pb-mug__step-title">Step 2 — Personalise Your Tag</h2>
// 												<p className="pb-body pb-mug__step-intro">
// 													Enter the details to engrave on your wooden tag. Front-side text is required;
// 													back-side text is optional.
// 												</p>

// 												{selectedDesign ? (
// 													<div className="pb-wt__chosen">
// 														<div className="pb-wt__chosen-media">
// 															<img src={getImgSrc(selectedDesign)} alt={selectedDesign.alt_text || selectedDesign.title || ''} />
// 														</div>
// 														<div>
// 															<span className="pb-wt__chosen-label">Selected design</span>
// 															<span className="pb-wt__chosen-title">{selectedDesign.title || 'Wooden Tag'}</span>
// 															<button
// 																type="button"
// 																className="pb-wt__chosen-change"
// 																onClick={() => setStep(1)}
// 															>
// 																Change design
// 															</button>
// 														</div>
// 													</div>
// 												) : null}

// 												<div className="pb-mug__field">
// 													<label className="pb-mug__field-label" htmlFor="wt-pet-name">
// 														Pet's Name <span className="pb-mug__req">*</span>
// 													</label>
// 													<input
// 														id="wt-pet-name"
// 														className="pb-mug__input"
// 														type="text"
// 														maxLength={60}
// 														value={petName}
// 														placeholder="e.g. Panther"
// 														onChange={(e) => setPetName(e.target.value)}
// 													/>
// 												</div>

// 												<div className="pb-mug__field">
// 													<label className="pb-mug__field-label" htmlFor="wt-front">
// 														Front-side engraving <span className="pb-mug__req">*</span>
// 													</label>
// 													<input
// 														id="wt-front"
// 														className="pb-mug__input"
// 														type="text"
// 														maxLength={80}
// 														value={frontText}
// 														placeholder="e.g. Panther"
// 														onChange={(e) => setFrontText(e.target.value)}
// 													/>
// 												</div>

// 												<div className="pb-mug__field">
// 													<label className="pb-mug__field-label" htmlFor="wt-back">
// 														Back-side engraving (optional)
// 													</label>
// 													<input
// 														id="wt-back"
// 														className="pb-mug__input"
// 														type="text"
// 														maxLength={120}
// 														value={backText}
// 														placeholder="e.g. If found, please call…"
// 														onChange={(e) => setBackText(e.target.value)}
// 													/>
// 												</div>

// 												<div className="pb-mug__field">
// 													<label className="pb-mug__field-label" htmlFor="wt-contact">
// 														Owner's Contact Number (optional)
// 													</label>
// 													<input
// 														id="wt-contact"
// 														className="pb-mug__input"
// 														type="text"
// 														maxLength={40}
// 														value={contactNumber}
// 														placeholder="e.g. 0400 000 000"
// 														onChange={(e) => setContactNumber(e.target.value)}
// 													/>
// 												</div>

// 												<div className="pb-mug__field">
// 													<label className="pb-mug__field-label" htmlFor="wt-instructions">
// 														Additional Instructions (optional)
// 													</label>
// 													<textarea
// 														id="wt-instructions"
// 														className="pb-mug__textarea"
// 														maxLength={500}
// 														rows={4}
// 														value={instructions}
// 														placeholder="Any extra details for our engraving team…"
// 														onChange={(e) => setInstructions(e.target.value)}
// 													/>
// 												</div>
// 											</div>
// 										) : null}

// 										{isReview ? (
// 											<div className="pb-mug__step-content">
// 												<h2 className="pb-h3 pb-mug__step-title">{`Step ${totalSteps} — Review & Place Your Order`}</h2>
// 												<div className="pb-mug__summary">
// 													<div className="pb-mug__summary-row">
// 														<div className="pb-mug__summary-photo">
// 															{selectedDesign ? (
// 																<img
// 																	src={getImgSrc(selectedDesign)}
// 																	alt={selectedDesign.alt_text || selectedDesign.title || ''}
// 																/>
// 															) : (
// 																<span className="pb-mug__empty" style={{ padding: '24px 8px' }}>No design selected</span>
// 															)}
// 														</div>
// 														<div className="pb-mug__summary-details">
// 															<dl className="pb-mug__summary-list">
// 																<div><dt>Product</dt><dd>Custom Wooden Pet Name Tag</dd></div>
// 																<div><dt>Selected design</dt><dd>{selectedDesign?.title || '—'}</dd></div>
// 																<div><dt>Pet's Name</dt><dd>{petName.trim() || '—'}</dd></div>
// 																<div><dt>Front-side engraving</dt><dd>{frontText.trim() || '—'}</dd></div>
// 																<div><dt>Back-side engraving</dt><dd>{backText.trim() || '—'}</dd></div>
// 																<div><dt>Contact number</dt><dd>{contactNumber.trim() || '—'}</dd></div>
// 																{instructions.trim() ? (
// 																	<div><dt>Instructions</dt><dd>{instructions.trim()}</dd></div>
// 																) : null}
// 																<div><dt>Quantity</dt><dd>{quantity}</dd></div>
// 																<div><dt>Unit price</dt><dd>{PRICE_LABEL}</dd></div>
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
// 															<label className="pb-mug__field-label" htmlFor="wt-name">Full name <span className="pb-mug__req">*</span></label>
// 															<input id="wt-name" className="pb-mug__input" type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
// 															{formErrors.customerName ? <p className="pb-mug__field-error">{formErrors.customerName}</p> : null}
// 														</div>
// 														<div className="pb-mug__field">
// 															<label className="pb-mug__field-label" htmlFor="wt-email">Email address <span className="pb-mug__req">*</span></label>
// 															<input id="wt-email" className="pb-mug__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
// 															{formErrors.email ? <p className="pb-mug__field-error">{formErrors.email}</p> : null}
// 														</div>
// 														<div className="pb-mug__field">
// 															<label className="pb-mug__field-label" htmlFor="wt-phone">Contact number</label>
// 															<input id="wt-phone" className="pb-mug__input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
// 															{formErrors.phone ? <p className="pb-mug__field-error">{formErrors.phone}</p> : null}
// 														</div>
// 													</div>
// 												</div>

// 												{submitError ? <p className="pb-mug__error">{submitError}</p> : null}

// 												<div className="pb-wt__cart-notice pb-wt__cart-notice--compact">
// 													<strong>Add to Cart is not yet available for personalised wooden tags.</strong>
// 													<span>
// 										Your personalisation is saved securely with your order request. Online cart
// 										checkout for personalised wooden tags is pending verification that customisation
// 										details stay linked to each cart item. Place your order request and our team will
// 										confirm payment arrangements with you.
// 													</span>
// 												</div>

// 												<div className="pb-mug__nav">
// 													<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
// 													<button type="button" className="pb-btn pb-btn--primary" disabled={submitting} onClick={placeOrder}>
// 														{submitting ? 'Saving your order…' : 'Place Order Request'}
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


import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import Footer from '@/pages/builder/shared/Footer';
import pb from '@/lib/pocketbaseClient';
import { getProductByHandle, formatCurrency } from '@/api/EcommerceApi';
import { useEcommerceCart } from '@/components/builder/blocks/EcommerceCart';
import { PRODUCT_CONFIGS } from './customOrderConfig';
import { useOrderIntent } from '@/components/builder/useOrderIntent';

const PAGE_STYLE = {
	'--font-primary': "'Young Serif', serif",
	'--font-secondary': "'Hanken Grotesk', sans-serif",
};
const FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

const PRICE_CENTS = 2500;
const PRICE_LABEL = 'A$25.00';
const GALLERY_KEY = 'wooden-tags';
const REF_PREFIX = 'PB-WOOD';
const WOODEN_PRODUCT_ID = PRODUCT_CONFIGS['wooden-tag'].productId;

function formatAUD(cents) {
	return `A$${(cents / 100).toFixed(2)}`;
}

function generateOrderRef() {
	const ts = Date.now().toString(36).toUpperCase();
	const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `${REF_PREFIX}-${ts}${rand}`;
}

function getImgSrc(record) {
	if (record && record.image_file) {
		return pb.files.getUrl(record, record.image_file);
	}
	return record ? record.image_url || '' : '';
}

const STEP_LABELS = ['Choose Tag', 'Personalise', 'Review & Submit'];

export default function WoodenTagOrderPage() {
	const [searchParams] = useSearchParams();
	const preselectId = searchParams.get('design') || '';

	const [step, setStep] = useState(1);
	const [designs, setDesigns] = useState([]);
	const [loadingDesigns, setLoadingDesigns] = useState(true);
	const [designsError, setDesignsError] = useState(null);
	const [selectedDesignId, setSelectedDesignId] = useState(preselectId);

	const [petName, setPetName] = useState('');
	const [frontText, setFrontText] = useState('');
	const [backText, setBackText] = useState('');
	const [contactNumber, setContactNumber] = useState('');
	const [instructions, setInstructions] = useState('');

	const [quantity, setQuantity] = useState(1);
	const [customerName, setCustomerName] = useState('');
	const [email, setEmail] = useState('');
	const [phone, setPhone] = useState('');
	const [formErrors, setFormErrors] = useState({});
	const [submitting, setSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState('');
	const [orderRef, setOrderRef] = useState('');
	const [addedToCart, setAddedToCart] = useState(false);

	const navigate = useNavigate();
	const intent = useOrderIntent();
	const { addItem, closeCart, checkout, checkoutStatus } = useEcommerceCart();
	const [product, setProduct] = useState(null);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const result = await getProductByHandle(WOODEN_PRODUCT_ID);
				if (!cancelled) setProduct(result);
			} catch (err) {
				if (!cancelled) setProduct(null);
			}
		})();
		return () => { cancelled = true; };
	}, []);

	// Load the real wooden-tag gallery photographs as selectable designs.
	useEffect(() => {
		let cancelled = false;
		setLoadingDesigns(true);
		setDesignsError(null);
		(async () => {
			try {
				const records = await pb.collection('gallery_images').getFullList({
					filter: `collection_key = "${GALLERY_KEY}"`,
					sort: 'sort_order,created',
				});
				if (!cancelled) setDesigns(records);
			} catch (e) {
				if (!cancelled) setDesignsError(e);
			} finally {
				if (!cancelled) setLoadingDesigns(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	// If a design was preselected from the gallery URL, validate it exists once loaded.
	useEffect(() => {
		if (!designs.length || !preselectId) return;
		const exists = designs.some((d) => d.id === preselectId);
		if (!exists) setSelectedDesignId('');
	}, [designs, preselectId]);

	const selectedDesign = useMemo(
		() => designs.find((d) => d.id === selectedDesignId) || null,
		[designs, selectedDesignId],
	);

	const totalSteps = STEP_LABELS.length;
	const isReview = step === totalSteps;

	function canAdvance() {
		if (step === 1) return Boolean(selectedDesignId);
		if (isReview) return true;
		if (step === 2) {
			return Boolean(petName.trim()) && Boolean(frontText.trim());
		}
		return true;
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
		const ref = generateOrderRef();

		const personalization = {
			product: 'Custom Wooden Pet Name Tag',
			price: PRICE_LABEL,
			quantity,
			selected_design: selectedDesign
				? {
						id: selectedDesign.id,
						title: selectedDesign.title || '',
						image_url: getImgSrc(selectedDesign),
					}
				: null,
			selections: [
				{ label: "Pet's Name", value: petName.trim() },
				{ label: 'Front-side engraving', value: frontText.trim() },
				{ label: 'Back-side engraving (optional)', value: backText.trim() || '—' },
				{ label: "Owner's Contact Number (optional)", value: contactNumber.trim() || '—' },
			],
		};

		try {
			await pb.collection('custom_orders').create({
				order_ref: ref,
				product_type: 'Custom Wooden Pet Name Tag',
				customer_name: customerName.trim(),
				email: email.trim(),
				phone: phone.trim(),
				quantity,
				personalization,
				instructions: instructions.trim(),
				status: 'pending',
				payment_status: 'pending_payment',
			});
		} catch (err) {
			setSubmitting(false);
			setSubmitError('We could not save your order details. Please try again.');
			return;
		}

		// Personalisation is complete and saved: add the real store product to the
		// cart. order_ref keeps each personalised tag on its own cart line and links
		// it back to its custom_orders record.
		const variant = product && product.variants && product.variants[0];
		if (product && variant) {
			const unitCents = variant.price_in_cents ?? product.price_in_cents ?? PRICE_CENTS;
			const currencyInfo = variant.currency_info;
			addItem({
				id: product.id,
				variant_id: variant.id || product.id,
				variant_title: '',
				title: product.title,
				image: product.image || (selectedDesign ? getImgSrc(selectedDesign) : ''),
				price_formatted: variant.price_formatted || product.price_formatted || formatCurrency(unitCents, currencyInfo) || PRICE_LABEL,
				price_amount: unitCents,
				currency: variant.currency || product.currency,
				currency_info: currencyInfo,
				type: product.type && product.type.value,
				quantity,
				custom_fields: [],
				order_ref: ref,
				pet_name: petName.trim(),
				design: selectedDesign ? selectedDesign.title || selectedDesign.id : '',
				instructions: instructions.trim(),
				photo_refs: [{ kind: 'custom_order', order_ref: ref }],
			});
			if (intent === 'cart') {
				// "Add to Cart": back to the shop with the cart drawer open.
				setSubmitting(false);
				navigate('/shop');
				return;
			}
			closeCart();
			setAddedToCart(true);
		}

		setOrderRef(ref);
		setSubmitting(false);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	const totalDisplay = formatAUD(PRICE_CENTS * quantity);

	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>Custom Wooden Pet Name Tag — Personalise &amp; Order | Pet Bunting</title>
				<meta
					name="description"
					content="Design your personalised wooden pet name tag. Choose a design from our collection, add your pet's details and review your personalisation before placing your order."
				/>
			</Helmet>
			<Page pageId="custom-order" locale="system" style={PAGE_STYLE} googleFontsHref={FONTS_HREF} customFontsCss="">
				<Header />
				<div className="page__blocks">
					<section className="pb-section pb-section--cream" id="wooden-tag-builder">
						<div className="pb-container pb-container--narrow">
							<div className="pb-mug__head">
								<span className="pb-eyebrow">Personalised Wooden Tags</span>
								<h1 className="pb-h2">Custom Wooden Pet Name Tag</h1>
								<p className="pb-lead">
									Choose a wooden tag design from our collection, add your pet's details and review
									your personalisation before placing your order. Each tag is hand-crafted from natural
									timber and engraved to order.
								</p>
								<p className="pb-mug__price" style={{ marginBottom: 0 }}>{PRICE_LABEL}</p>
							</div>

							{orderRef ? (
								<div className="pb-mug__confirmation">
									<div className="pb-mug__confirmation-icon" aria-hidden="true">&#10003;</div>
									<h2 className="pb-h3">{addedToCart ? 'Thank you for your order!' : 'Thank you for your order request!'}</h2>
									<p className="pb-body">
										{addedToCart
											? 'Your personalisation details have been received and your wooden tag has been added to your cart. Complete checkout to confirm payment and we will begin crafting your order.'
											: 'Your personalisation details have been received, including your selected tag design, your pet\'s name and engraving details. Our team will review your selections and contact you shortly to confirm the details and arrange payment for your wooden tag.'}
									</p>
									<div className="pb-mug__ref">
										<span className="pb-mug__ref-label">Order reference</span>
										<span className="pb-mug__ref-value">{orderRef}</span>
									</div>
									<p className="pb-mug__note">
										A copy of your selections — including the chosen design photograph — has been saved
										with your order reference. Keep this reference for any follow-up questions.
									</p>
									<div className="pb-btn-group pb-mug__confirmation-actions">
										{addedToCart ? (
											<>
												<button
													type="button"
													className="pb-btn pb-btn--primary"
													disabled={checkoutStatus === 'loading'}
													onClick={() => checkout()}
												>
													{checkoutStatus === 'loading' ? 'Starting checkout…' : 'Proceed to Checkout'}
												</button>
												<Link to="/shop" className="pb-btn pb-btn--outline">Continue Shopping</Link>
											</>
										) : (
											<>
												<Link to="/shop" className="pb-btn pb-btn--primary">Continue Shopping</Link>
												<Link to="/contact" className="pb-btn pb-btn--outline">Contact Us</Link>
											</>
										)}
									</div>
								</div>
							) : (
								<>
									<ol className="pb-mug__stepper">
										{STEP_LABELS.map((label, index) => {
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
										{step === 1 ? (
											<div className="pb-mug__step-content">
												<h2 className="pb-h3 pb-mug__step-title">Step 1 — Choose Your Wooden Tag</h2>
												<p className="pb-body pb-mug__step-intro">
													Select a wooden tag design from our engraved collection below. These are real
													examples of the tags we craft — your selection helps our team understand the
													style and shape you'd like. We'll confirm the exact engraving with you before
													making your tag.
												</p>

												{loadingDesigns ? (
													<p className="pb-mug__empty">Loading tag designs…</p>
												) : designsError ? (
													<p className="pb-mug__empty">
														We couldn't load the tag designs right now. Please try again shortly, or{' '}
														<Link to="/engraved-wooden-pet-tags">browse the collection</Link>.
													</p>
												) : designs.length === 0 ? (
													<p className="pb-mug__empty">
														Tag designs are being prepared.{' '}
														<Link to="/contact">Contact us</Link> to enquire about available designs.
													</p>
												) : (
													<div className="pb-mug__designs pb-wt__designs">
														{designs.map((design) => {
															const isSelected = selectedDesignId === design.id;
															return (
																<button
																	key={design.id}
																	type="button"
																	className={`pb-mug__design pb-wt__design ${isSelected ? 'pb-mug__design--selected' : ''}`}
																	onClick={() => setSelectedDesignId(design.id)}
																>
																	<div className="pb-mug__design-media pb-wt__design-media">
																		<img
																			src={getImgSrc(design)}
																			alt={design.alt_text || design.title || 'Wooden pet tag design'}
																			loading="lazy"
																		/>
																		{isSelected ? (
																			<span className="pb-mug__design-check" aria-hidden="true">✓</span>
																		) : null}
																	</div>
																	<div className="pb-mug__design-body">
																		<span className="pb-mug__design-title">
																			{design.title || 'Wooden Tag'}
																		</span>
																	</div>
																</button>
															);
														})}
													</div>
												)}

												{selectedDesign ? (
													<p className="pb-wt__selected-note">
														Selected: <strong>{selectedDesign.title || 'Wooden Tag'}</strong>
													</p>
												) : null}

												<p className="pb-body pb-mug__step-intro" style={{ marginTop: 20 }}>
													Prefer to browse the full gallery first?{' '}
													<Link to="/engraved-wooden-pet-tags">View the Engraved Wooden Tags collection</Link>{' '}
													and choose a design from there.
												</p>
											</div>
										) : null}

										{step === 2 ? (
											<div className="pb-mug__step-content">
												<h2 className="pb-h3 pb-mug__step-title">Step 2 — Personalise Your Tag</h2>
												<p className="pb-body pb-mug__step-intro">
													Enter the details to engrave on your wooden tag. Front-side text is required;
													back-side text is optional.
												</p>

												{selectedDesign ? (
													<div className="pb-wt__chosen">
														<div className="pb-wt__chosen-media">
															<img src={getImgSrc(selectedDesign)} alt={selectedDesign.alt_text || selectedDesign.title || ''} />
														</div>
														<div>
															<span className="pb-wt__chosen-label">Selected design</span>
															<span className="pb-wt__chosen-title">{selectedDesign.title || 'Wooden Tag'}</span>
															<button
																type="button"
																className="pb-wt__chosen-change"
																onClick={() => setStep(1)}
															>
																Change design
															</button>
														</div>
													</div>
												) : null}

												<div className="pb-mug__field">
													<label className="pb-mug__field-label" htmlFor="wt-pet-name">
														Pet's Name <span className="pb-mug__req">*</span>
													</label>
													<input
														id="wt-pet-name"
														className="pb-mug__input"
														type="text"
														maxLength={60}
														value={petName}
														placeholder="e.g. Panther"
														onChange={(e) => setPetName(e.target.value)}
													/>
												</div>

												<div className="pb-mug__field">
													<label className="pb-mug__field-label" htmlFor="wt-front">
														Front-side engraving <span className="pb-mug__req">*</span>
													</label>
													<input
														id="wt-front"
														className="pb-mug__input"
														type="text"
														maxLength={80}
														value={frontText}
														placeholder="e.g. Panther"
														onChange={(e) => setFrontText(e.target.value)}
													/>
												</div>

												<div className="pb-mug__field">
													<label className="pb-mug__field-label" htmlFor="wt-back">
														Back-side engraving (optional)
													</label>
													<input
														id="wt-back"
														className="pb-mug__input"
														type="text"
														maxLength={120}
														value={backText}
														placeholder="e.g. If found, please call…"
														onChange={(e) => setBackText(e.target.value)}
													/>
												</div>

												<div className="pb-mug__field">
													<label className="pb-mug__field-label" htmlFor="wt-contact">
														Owner's Contact Number (optional)
													</label>
													<input
														id="wt-contact"
														className="pb-mug__input"
														type="text"
														maxLength={40}
														value={contactNumber}
														placeholder="e.g. 0400 000 000"
														onChange={(e) => setContactNumber(e.target.value)}
													/>
												</div>

												<div className="pb-mug__field">
													<label className="pb-mug__field-label" htmlFor="wt-instructions">
														Additional Instructions (optional)
													</label>
													<textarea
														id="wt-instructions"
														className="pb-mug__textarea"
														maxLength={500}
														rows={4}
														value={instructions}
														placeholder="Any extra details for our engraving team…"
														onChange={(e) => setInstructions(e.target.value)}
													/>
												</div>
											</div>
										) : null}

										{isReview ? (
											<div className="pb-mug__step-content">
												<h2 className="pb-h3 pb-mug__step-title">{`Step ${totalSteps} — Review & Place Your Order`}</h2>
												<div className="pb-mug__summary">
													<div className="pb-mug__summary-row">
														<div className="pb-mug__summary-photo">
															{selectedDesign ? (
																<img
																	src={getImgSrc(selectedDesign)}
																	alt={selectedDesign.alt_text || selectedDesign.title || ''}
																/>
															) : (
																<span className="pb-mug__empty" style={{ padding: '24px 8px' }}>No design selected</span>
															)}
														</div>
														<div className="pb-mug__summary-details">
															<dl className="pb-mug__summary-list">
																<div><dt>Product</dt><dd>Custom Wooden Pet Name Tag</dd></div>
																<div><dt>Selected design</dt><dd>{selectedDesign?.title || '—'}</dd></div>
																<div><dt>Pet's Name</dt><dd>{petName.trim() || '—'}</dd></div>
																<div><dt>Front-side engraving</dt><dd>{frontText.trim() || '—'}</dd></div>
																<div><dt>Back-side engraving</dt><dd>{backText.trim() || '—'}</dd></div>
																<div><dt>Contact number</dt><dd>{contactNumber.trim() || '—'}</dd></div>
																{instructions.trim() ? (
																	<div><dt>Instructions</dt><dd>{instructions.trim()}</dd></div>
																) : null}
																<div><dt>Quantity</dt><dd>{quantity}</dd></div>
																<div><dt>Unit price</dt><dd>{PRICE_LABEL}</dd></div>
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
															<label className="pb-mug__field-label" htmlFor="wt-name">Full name <span className="pb-mug__req">*</span></label>
															<input id="wt-name" className="pb-mug__input" type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
															{formErrors.customerName ? <p className="pb-mug__field-error">{formErrors.customerName}</p> : null}
														</div>
														<div className="pb-mug__field">
															<label className="pb-mug__field-label" htmlFor="wt-email">Email address <span className="pb-mug__req">*</span></label>
															<input id="wt-email" className="pb-mug__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
															{formErrors.email ? <p className="pb-mug__field-error">{formErrors.email}</p> : null}
														</div>
														<div className="pb-mug__field">
															<label className="pb-mug__field-label" htmlFor="wt-phone">Contact number</label>
															<input id="wt-phone" className="pb-mug__input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
															{formErrors.phone ? <p className="pb-mug__field-error">{formErrors.phone}</p> : null}
														</div>
													</div>
												</div>

												{submitError ? <p className="pb-mug__error">{submitError}</p> : null}

												<div className="pb-wt__cart-notice pb-wt__cart-notice--compact">
													<strong>Add to Cart is not yet available for personalised wooden tags.</strong>
													<span>
										Your personalisation is saved securely with your order request. Online cart
										checkout for personalised wooden tags is pending verification that customisation
										details stay linked to each cart item. Place your order request and our team will
										confirm payment arrangements with you.
													</span>
												</div>

												<div className="pb-mug__nav">
													<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
													<button type="button" className="pb-btn pb-btn--primary" disabled={submitting} onClick={placeOrder}>
														{submitting ? 'Saving your order…' : 'Place Order Request'}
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
