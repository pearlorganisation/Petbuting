// import React, { useEffect, useMemo, useRef, useState } from 'react';
// import { Helmet } from 'react-helmet';
// import { Link } from 'react-router-dom';
// import Page from '@/components/builder/Page';
// import Header from '@/pages/builder/shared/Header';
// import Footer from '@/pages/builder/shared/Footer';
// import pb from '@/lib/pocketbaseClient';
// import { useEcommerceCart } from '@/components/builder/blocks/EcommerceCart';
// import { getProductByHandle, formatCurrency } from '@/api/EcommerceApi';

// const MUG_PRODUCT_ID = 'prod_01M6TW9ZPCFGSMY6SRDVAX3QCH';

// const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
// const MAX_SIZE = 10 * 1024 * 1024; // 10MB

// // Design styles genuinely available on the existing site (each has a real
// // product image). No fabricated options are added.
// const DESIGNS = [
// 	{
// 		id: 'original',
// 		name: 'Original Photograph',
// 		desc: 'Your pet\'s photo printed true to life.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png 1216w',
// 	},
// 	{
// 		id: 'illustrated',
// 		name: 'Illustrated Portrait',
// 		desc: 'An illustrated portrait style for your pet.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png 1216w',
// 	},
// 	{
// 		id: 'minimalist',
// 		name: 'Elegant Minimalist',
// 		desc: 'A clean, minimalist style in soft gold tones.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png 1216w',
// 	},
// 	{
// 		id: 'colourful',
// 		name: 'Colourful Artistic',
// 		desc: 'A bright, colourful artistic style.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png 1216w',
// 	},
// 	{
// 		id: 'christmas',
// 		name: 'Christmas Theme',
// 		desc: 'Festive seasonal styling for the holidays.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png 1216w',
// 	},
// 	{
// 		id: 'memorial',
// 		name: 'Memorial Design',
// 		desc: 'A tender keepsake to remember a beloved pet.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png 1216w',
// 	},
// ];

// const STEP_LABELS = ['Upload Photo', "Pet's Name", 'Select Design', 'Review & Add to Cart'];

// function generateOrderRef() {
// 	const ts = Date.now().toString(36).toUpperCase();
// 	const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
// 	return `PB-MUG-${ts}${rand}`;
// }

// function validateFile(file) {
// 	if (!file) return 'Please select a photo to upload.';
// 	if (!ACCEPTED_TYPES.includes(file.type)) {
// 		return 'Unsupported file type. Please upload a JPG, PNG or WEBP image.';
// 	}
// 	if (file.size > MAX_SIZE) {
// 		return 'That image is too large. Please upload an image 10MB or smaller.';
// 	}
// 	return '';
// }

// export default function CustomMugPage() {
// 	const [product, setProduct] = useState(null);
// 	const [productError, setProductError] = useState(false);

// 	const [step, setStep] = useState(1);
// 	const [quantity, setQuantity] = useState(1);

// 	const [photoFile, setPhotoFile] = useState(null);
// 	const [photoPreview, setPhotoPreview] = useState('');
// 	const [photoError, setPhotoError] = useState('');
// 	const [isDragging, setIsDragging] = useState(false);
// 	const fileInputRef = useRef(null);

// 	const [petName, setPetName] = useState('');
// 	const [optionalMessage, setOptionalMessage] = useState('');

// 	const [designId, setDesignId] = useState('');

// 	const [customerName, setCustomerName] = useState('');
// 	const [email, setEmail] = useState('');
// 	const [phone, setPhone] = useState('');
// 	const [formErrors, setFormErrors] = useState({});

// 	const [submitting, setSubmitting] = useState(false);
// 	const [submitError, setSubmitError] = useState('');
// 	const [orderRef, setOrderRef] = useState('');

// 	const { addItem, closeCart, checkout, checkoutStatus } = useEcommerceCart();

// 	useEffect(() => {
// 		let cancelled = false;
// 		(async () => {
// 			try {
// 				const result = await getProductByHandle(MUG_PRODUCT_ID);
// 				if (!cancelled) setProduct(result);
// 			} catch (err) {
// 				if (!cancelled) setProductError(true);
// 			}
// 		})();
// 		return () => { cancelled = true; };
// 	}, []);

// 	const variant = product?.variants?.[0];
// 	const unitCents = variant?.price_in_cents ?? product?.price_in_cents ?? 0;
// 	const currencyInfo = variant?.currency_info;
// 	const unitFormatted = variant?.price_formatted || product?.price_formatted || formatCurrency(unitCents, currencyInfo);
// 	const totalFormatted = formatCurrency(unitCents * quantity, currencyInfo);
// 	const selectedDesign = useMemo(() => DESIGNS.find((d) => d.id === designId), [designId]);

// 	useEffect(() => {
// 		return () => {
// 			if (photoPreview) URL.revokeObjectURL(photoPreview);
// 		};
// 	}, [photoPreview]);

// 	function handleFile(file) {
// 		const error = validateFile(file);
// 		setPhotoError(error);
// 		if (error) return;
// 		if (photoPreview) URL.revokeObjectURL(photoPreview);
// 		setPhotoFile(file);
// 		setPhotoPreview(URL.createObjectURL(file));
// 	}

// 	function onFileChange(e) {
// 		const file = e.target.files?.[0];
// 		if (file) handleFile(file);
// 	}

// 	function onDrop(e) {
// 		e.preventDefault();
// 		setIsDragging(false);
// 		const file = e.dataTransfer.files?.[0];
// 		if (file) handleFile(file);
// 	}

// 	function removePhoto() {
// 		if (photoPreview) URL.revokeObjectURL(photoPreview);
// 		setPhotoFile(null);
// 		setPhotoPreview('');
// 		setPhotoError('');
// 		if (fileInputRef.current) fileInputRef.current.value = '';
// 	}

// 	function canAdvance() {
// 		if (step === 1) return !!photoFile;
// 		if (step === 2) return petName.trim().length > 0;
// 		if (step === 3) return !!designId;
// 		return true;
// 	}

// 	function next() {
// 		if (!canAdvance()) return;
// 		setStep((s) => Math.min(4, s + 1));
// 		window.scrollTo({ top: 0, behavior: 'smooth' });
// 	}

// 	function back() {
// 		setStep((s) => Math.max(1, s - 1));
// 		window.scrollTo({ top: 0, behavior: 'smooth' });
// 	}

// 	function validateCustomerFields() {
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

// 	async function addToCart() {
// 		if (!validateCustomerFields()) return;
// 		if (!photoFile || !product) return;

// 		setSubmitting(true);
// 		setSubmitError('');
// 		const ref = generateOrderRef();

// 		const fd = new FormData();
// 		fd.append('order_ref', ref);
// 		fd.append('customer_name', customerName.trim());
// 		fd.append('email', email.trim());
// 		fd.append('phone', phone.trim());
// 		fd.append('pet_name', petName.trim());
// 		fd.append('design', selectedDesign ? selectedDesign.name : designId);
// 		fd.append('mug_type', product.title);
// 		fd.append('quantity', String(quantity));
// 		fd.append('instructions', optionalMessage.trim());
// 		fd.append('status', 'pending');
// 		fd.append('payment_status', 'pending_payment');
// 		fd.append('photo', photoFile);

// 		try {
// 			await pb.collection('mug_orders').create(fd);
// 		} catch (err) {
// 			setSubmitting(false);
// 			setSubmitError('We could not save your order details. Please try again.');
// 			return;
// 		}

// 		// Add the real store product to the cart so the customer pays through the
// 		// existing checkout. The personalisation + photo are saved above.
// 		addItem({
// 			id: product.id,
// 			variant_id: variant?.id || product.id,
// 			variant_title: '',
// 			title: product.title,
// 			image: product.image,
// 			price_formatted: unitFormatted,
// 			price_amount: unitCents,
// 			currency: variant?.currency || product.currency,
// 			currency_info: currencyInfo,
// 			type: product?.type?.value,
// 			quantity,
// 			custom_fields: [],
// 				// custom_fields: [],
// 	order_ref: ref,
// 	pet_name: petName.trim(),
// 	design: selectedDesign ? selectedDesign.name : designId,
// 	instructions: optionalMessage.trim(),
// 	photo_refs: [{ kind: 'mug_order', order_ref: ref }],
// 		});
// 		// addItem opens the cart drawer by default; close it so the confirmation
// 		// screen (with the order reference) is what the customer sees.
// 		closeCart();

// 		setOrderRef(ref);
// 		setSubmitting(false);
// 		setStep(5);
// 		window.scrollTo({ top: 0, behavior: 'smooth' });
// 	}

// 	return (
// 		<>
// 			<Helmet>
// 				<html lang="en" />
// 				<title>Custom Pet Photo Mug — Personalise &amp; Order | Pet Bunting</title>
// 				<meta name="description" content="Design your personalised pet photo mug. Upload your pet's photograph, add their name, choose a design style and add to cart with Pet Bunting." />
// 			</Helmet>
// 			<Page
// 				pageId="custom-mug"
// 				locale="system"
// 				style={{
// 					'--font-primary': "'Young Serif', serif",
// 					'--font-secondary': "'Hanken Grotesk', sans-serif",
// 				}}
// 				googleFontsHref="https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap"
// 				customFontsCss=""
// 			>
// 				<Header />
// 				<div className="page__blocks">
// 					<section className="pb-section pb-section--cream" id="custom-mug-builder">
// 						<div className="pb-container pb-container--narrow">
// 							<div className="pb-mug__head">
// 								<span className="pb-eyebrow">Personalised Pet Mugs</span>
// 								<h1 className="pb-h2">Design Your Custom Pet Photo Mug</h1>
// 								<p className="pb-lead">
// 									Personalise your mug with your pet&rsquo;s photograph, name and an available
// 									design style. Upload a clear photo, add your pet&rsquo;s name, choose a design,
// 									then review your personalisation and add to cart. Your photograph and
// 									personalisation details are saved with your order.
// 								</p>
// 							</div>

// 							{orderRef ? (
// 								<div className="pb-mug__confirmation">
// 									<div className="pb-mug__confirmation-icon" aria-hidden="true">&#10003;</div>
// 									<h2 className="pb-h3">Thank you for choosing Pet Bunting!</h2>
// 									<p className="pb-body">
// 										Your personalised pet mug has been added to your cart. We will review your
// 										photograph and personalisation details before preparing your special keepsake.
// 									</p>
// 									<div className="pb-mug__ref">
// 										<span className="pb-mug__ref-label">Order reference</span>
// 										<span className="pb-mug__ref-value">{orderRef}</span>
// 									</div>
// 									<p className="pb-mug__note">
// 										Complete checkout to confirm payment and we&rsquo;ll begin crafting your order.
// 									</p>
// 									<div className="pb-btn-group pb-mug__confirmation-actions">
// 										<button
// 											type="button"
// 											className="pb-btn pb-btn--primary"
// 											disabled={checkoutStatus === 'loading'}
// 											onClick={() => checkout()}
// 										>
// 											{checkoutStatus === 'loading' ? 'Starting checkout…' : 'Proceed to Checkout'}
// 										</button>
// 										<Link to="/" className="pb-btn pb-btn--outline">Continue Shopping</Link>
// 									</div>
// 									{checkoutStatus === 'error' ? (
// 										<p className="pb-mug__error">Checkout could not start. You can complete payment from your cart.</p>
// 									) : null}
// 								</div>
// 							) : (
// 								<>
// 									<ol className="pb-mug__stepper">
// 										{STEP_LABELS.map((label, index) => {
// 											const n = index + 1;
// 											const stateClass = step === n
// 												? 'pb-mug__step--active'
// 												: step > n
// 													? 'pb-mug__step--done'
// 													: '';
// 											return (
// 												<li key={label} className={`pb-mug__step ${stateClass}`}>
// 													<span className="pb-mug__step-num">{step > n ? '✓' : n}</span>
// 													<span className="pb-mug__step-label">{label}</span>
// 												</li>
// 											);
// 										})}
// 									</ol>

// 									<div className="pb-mug__card">
// 										{productError ? (
// 											<p className="pb-mug__empty">We couldn't load the mug product. Please try again shortly.</p>
// 										) : null}

// 						{/* STEP 1 — Upload photo */}
// 						{step === 1 ? (
// 							<div className="pb-mug__step-content">
// 								<h2 className="pb-h3 pb-mug__step-title">Step 1 — Upload Your Pet&rsquo;s Photograph</h2>
// 								<p className="pb-body pb-mug__step-intro">
// 									Please upload a clear, high-quality photograph of your pet. A well-lit, sharp image
// 									produces the best printed result. Accepted formats: JPG, PNG and WEBP (max 10MB).
// 								</p>
// 								{photoPreview ? (
// 									<div className="pb-mug__preview">
// 										<div className="pb-mug__preview-media">
// 											<img src={photoPreview} alt="Your pet's photograph preview" />
// 										</div>
// 										<div className="pb-mug__preview-actions">
// 											<p className="pb-mug__preview-name">{photoFile?.name}</p>
// 											<div className="pb-btn-group">
// 												<button
// 													type="button"
// 													className="pb-btn pb-btn--outline pb-btn--sm"
// 													onClick={() => fileInputRef.current?.click()}
// 												>Replace photo</button>
// 												<button
// 													type="button"
// 													className="pb-btn pb-btn--outline pb-btn--sm"
// 													onClick={removePhoto}
// 												>Remove</button>
// 											</div>
// 										</div>
// 									</div>
// 								) : (
// 									<button
// 										type="button"
// 										className={`pb-mug__dropzone ${isDragging ? 'pb-mug__dropzone--drag' : ''}`}
// 										onClick={() => fileInputRef.current?.click()}
// 										onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
// 										onDragLeave={() => setIsDragging(false)}
// 										onDrop={onDrop}
// 									>
// 										<span className="pb-mug__dropzone-icon" aria-hidden="true">&#8679;</span>
// 										<span className="pb-mug__dropzone-title">Drag &amp; drop your pet's photo here</span>
// 										<span className="pb-mug__dropzone-text">or click to browse from your device</span>
// 										<span className="pb-mug__dropzone-hint">JPG, PNG or WEBP — up to 10MB</span>
// 									</button>
// 								)}
// 								<input
// 									ref={fileInputRef}
// 									type="file"
// 									accept="image/jpeg,image/png,image/webp"
// 									className="pb-mug__file-input"
// 									onChange={onFileChange}
// 								/>
// 								{photoError ? <p className="pb-mug__field-error">{photoError}</p> : null}
// 							</div>
// 						) : null}

// 						{/* STEP 2 — Pet's name */}
// 						{step === 2 ? (
// 							<div className="pb-mug__step-content">
// 								<h2 className="pb-h3 pb-mug__step-title">Step 2 — Enter Your Pet&rsquo;s Name</h2>
// 								<div className="pb-mug__name-grid">
// 									<div>
// 										<div className="pb-mug__field">
// 											<label className="pb-mug__field-label" htmlFor="pet-name">Pet's name <span className="pb-mug__req">*</span></label>
// 											<input
// 												id="pet-name"
// 												className="pb-mug__input"
// 												type="text"
// 												maxLength={60}
// 												value={petName}
// 												placeholder="e.g. Tuluo"
// 												onChange={(e) => setPetName(e.target.value)}
// 											/>
// 										</div>
// 										<div className="pb-mug__field">
// 											<label className="pb-mug__field-label" htmlFor="pet-message">Additional text or message (optional)</label>
// 											<textarea
// 												id="pet-message"
// 												className="pb-mug__textarea"
// 												maxLength={500}
// 												rows={4}
// 												value={optionalMessage}
// 												placeholder="Any extra personalisation instructions for our team…"
// 												onChange={(e) => setOptionalMessage(e.target.value)}
// 											/>
// 										</div>
// 									</div>
// 									<div className="pb-mug__live-preview">
// 										<div className="pb-mug__mock">
// 											<div className="pb-mug__mock-photo">
// 												{photoPreview ? (
// 													<img src={photoPreview} alt="" />
// 												) : (
// 													<span className="pb-mug__mock-placeholder">Your pet's photo</span>
// 												)}
// 											</div>
// 											<div className="pb-mug__mock-name">
// 												{petName.trim() ? petName.trim() : 'Your pet\'s name'}
// 											</div>
// 										</div>
// 										<p className="pb-mug__mock-caption">Live preview of your personalisation</p>
// 									</div>
// 								</div>
// 							</div>
// 						) : null}

// 						{/* STEP 3 — Select design */}
// 						{step === 3 ? (
// 							<div className="pb-mug__step-content">
// 								<h2 className="pb-h3 pb-mug__step-title">Step 3 — Select Your Design</h2>
// 								<p className="pb-body pb-mug__step-intro">
// 									Choose a design style for your mug. The example images below are illustrative and show each style; your finished mug is crafted from your uploaded photograph.
// 								</p>
// 								<div className="pb-mug__designs">
// 									{DESIGNS.map((d) => (
// 										<button
// 											key={d.id}
// 											type="button"
// 											className={`pb-mug__design ${designId === d.id ? 'pb-mug__design--selected' : ''}`}
// 											onClick={() => setDesignId(d.id)}
// 										>
// 											<div className="pb-mug__design-media">
// 												<img src={d.img} srcSet={d.srcset} sizes="(min-width: 921px) 33vw, (min-width: 561px) 50vw, 100vw" alt={d.name} loading="lazy" />
// 												{designId === d.id ? <span className="pb-mug__design-check" aria-hidden="true">✓</span> : null}
// 											</div>
// 											<div className="pb-mug__design-body">
// 												<span className="pb-mug__design-title">{d.name}</span>
// 												<span className="pb-mug__design-desc">{d.desc}</span>
// 											</div>
// 										</button>
// 									))}
// 								</div>
// 							</div>
// 						) : null}

// 						{/* STEP 4 — Review your personalisation */}
// 						{step === 4 ? (
// 							<div className="pb-mug__step-content">
// 								<h2 className="pb-h3 pb-mug__step-title">Step 4 — Review Your Personalisation</h2>
// 								<div className="pb-mug__summary">
// 									<div className="pb-mug__summary-row">
// 										<div className="pb-mug__summary-photo">
// 											{photoPreview ? <img src={photoPreview} alt="Your pet's photograph" /> : null}
// 										</div>
// 										<div className="pb-mug__summary-details">
// 											<dl className="pb-mug__summary-list">
// 												<div><dt>Mug</dt><dd>{product?.title || 'Custom Pet Photo Mug'}</dd></div>
// 												<div><dt>Pet's name</dt><dd>{petName.trim() || '—'}</dd></div>
// 												<div><dt>Design</dt><dd>{selectedDesign?.name || '—'}</dd></div>
// 												{optionalMessage.trim() ? (
// 													<div><dt>Instructions</dt><dd>{optionalMessage.trim()}</dd></div>
// 												) : null}
// 												<div><dt>Unit price</dt><dd>{unitFormatted}</dd></div>
// 												<div className="pb-mug__summary-total"><dt>Total</dt><dd>{totalFormatted}</dd></div>
// 											</dl>
// 										</div>
// 									</div>
// 									{selectedDesign ? (
// 										<div className="pb-mug__summary-design">
// 											<div className="pb-mug__summary-design-media">
// 												<img src={selectedDesign.img} srcSet={selectedDesign.srcset} sizes="220px" alt={selectedDesign.name} loading="lazy" />
// 											</div>
// 											<span className="pb-mug__summary-design-label">Illustrative example — {selectedDesign.name}</span>
// 										</div>
// 									) : null}
// 								</div>

// 								<div className="pb-mug__qty pb-mug__qty--review">
// 									<span className="pb-mug__field-label">Quantity</span>
// 									<div className="pb-mug__qty-controls">
// 										<button
// 											type="button"
// 											className="pb-mug__qty-btn"
// 											onClick={() => setQuantity((q) => Math.max(1, q - 1))}
// 											aria-label="Decrease quantity"
// 										>−</button>
// 										<span className="pb-mug__qty-value">{quantity}</span>
// 										<button
// 											type="button"
// 											className="pb-mug__qty-btn"
// 											onClick={() => setQuantity((q) => Math.min(50, q + 1))}
// 											aria-label="Increase quantity"
// 										>+</button>
// 									</div>
// 								</div>

// 								<div className="pb-mug__customer">
// 									<h3 className="pb-mug__customer-title">Your contact details</h3>
// 									<p className="pb-body pb-mug__step-intro">
// 										We use these to send your order confirmation and match your photograph to your payment.
// 									</p>
// 									<div className="pb-mug__customer-grid">
// 										<div className="pb-mug__field">
// 											<label className="pb-mug__field-label" htmlFor="cust-name">Full name <span className="pb-mug__req">*</span></label>
// 											<input
// 												id="cust-name"
// 												className="pb-mug__input"
// 												type="text"
// 												value={customerName}
// 												onChange={(e) => setCustomerName(e.target.value)}
// 											/>
// 											{formErrors.customerName ? <p className="pb-mug__field-error">{formErrors.customerName}</p> : null}
// 										</div>
// 										<div className="pb-mug__field">
// 											<label className="pb-mug__field-label" htmlFor="cust-email">Email address <span className="pb-mug__req">*</span></label>
// 											<input
// 												id="cust-email"
// 												className="pb-mug__input"
// 												type="email"
// 												value={email}
// 												onChange={(e) => setEmail(e.target.value)}
// 											/>
// 											{formErrors.email ? <p className="pb-mug__field-error">{formErrors.email}</p> : null}
// 										</div>
// 										<div className="pb-mug__field">
// 											<label className="pb-mug__field-label" htmlFor="cust-phone">Contact number</label>
// 											<input
// 												id="cust-phone"
// 												className="pb-mug__input"
// 												type="tel"
// 												value={phone}
// 												onChange={(e) => setPhone(e.target.value)}
// 											/>
// 											{formErrors.phone ? <p className="pb-mug__field-error">{formErrors.phone}</p> : null}
// 										</div>
// 									</div>
// 								</div>

// 								{submitError ? <p className="pb-mug__error">{submitError}</p> : null}

// 								<div className="pb-mug__nav">
// 									<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
// 									<button
// 										type="button"
// 										className="pb-btn pb-btn--primary"
// 										disabled={submitting}
// 										onClick={addToCart}
// 									>
// 										{submitting ? 'Adding to cart…' : 'Add to Cart'}
// 									</button>
// 								</div>
// 							</div>
// 						) : null}

// 						{/* Shared nav for steps 1–3 */}
// 						{step >= 1 && step <= 3 ? (
// 							<div className="pb-mug__nav">
// 								{step > 1 ? (
// 									<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
// 								) : <span />}
// 								<button
// 									type="button"
// 									className="pb-btn pb-btn--primary"
// 									disabled={!canAdvance()}
// 									onClick={next}
// 								>
// 									Continue
// 								</button>
// 							</div>
// 						) : null}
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


import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { useOrderIntent } from '@/components/builder/useOrderIntent';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import Footer from '@/pages/builder/shared/Footer';
import pb from '@/lib/pocketbaseClient';
import { useEcommerceCart } from '@/components/builder/blocks/EcommerceCart';
import { getProductByHandle, formatCurrency } from '@/api/EcommerceApi';

const MUG_PRODUCT_ID = 'prod_01M6TW9ZPCFGSMY6SRDVAX3QCH';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

// Design styles genuinely available on the existing site (each has a real
// product image). No fabricated options are added.
const DESIGNS = [
	{
		id: 'original',
		name: 'Original Photograph',
		desc: 'Your pet\'s photo printed true to life.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a62d0a0-3066-43c6-b7e7-ff24f9511603.png 1216w',
	},
	{
		id: 'illustrated',
		name: 'Illustrated Portrait',
		desc: 'An illustrated portrait style for your pet.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/e773f124-4e83-481c-88e0-cd7f541150e8.png 1216w',
	},
	{
		id: 'minimalist',
		name: 'Elegant Minimalist',
		desc: 'A clean, minimalist style in soft gold tones.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4768e053-9e98-4b5b-92cb-6e6458bf3450.png 1216w',
	},
	{
		id: 'colourful',
		name: 'Colourful Artistic',
		desc: 'A bright, colourful artistic style.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/6154e984-de54-4368-b25c-8764b93f50fa.png 1216w',
	},
	{
		id: 'christmas',
		name: 'Christmas Theme',
		desc: 'Festive seasonal styling for the holidays.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/512e3e02-b1ea-4f9d-bf15-db8fc0609872.png 1216w',
	},
	{
		id: 'memorial',
		name: 'Memorial Design',
		desc: 'A tender keepsake to remember a beloved pet.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/673b05ff-c04e-4dad-a7bf-fd77b2d5d51f.png 1216w',
	},
];

const STEP_LABELS = ['Upload Photo', "Pet's Name", 'Select Design', 'Review & Add to Cart'];

function generateOrderRef() {
	const ts = Date.now().toString(36).toUpperCase();
	const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `PB-MUG-${ts}${rand}`;
}

function validateFile(file) {
	if (!file) return 'Please select a photo to upload.';
	if (!ACCEPTED_TYPES.includes(file.type)) {
		return 'Unsupported file type. Please upload a JPG, PNG or WEBP image.';
	}
	if (file.size > MAX_SIZE) {
		return 'That image is too large. Please upload an image 10MB or smaller.';
	}
	return '';
}

export default function CustomMugPage() {
	const [product, setProduct] = useState(null);
	const [productError, setProductError] = useState(false);

	const [step, setStep] = useState(1);
	const [quantity, setQuantity] = useState(1);

	const [photoFile, setPhotoFile] = useState(null);
	const [photoPreview, setPhotoPreview] = useState('');
	const [photoError, setPhotoError] = useState('');
	const [isDragging, setIsDragging] = useState(false);
	const fileInputRef = useRef(null);

	const [petName, setPetName] = useState('');
	const [optionalMessage, setOptionalMessage] = useState('');

	const [designId, setDesignId] = useState('');

	const [customerName, setCustomerName] = useState('');
	const [email, setEmail] = useState('');
	const [phone, setPhone] = useState('');
	const [formErrors, setFormErrors] = useState({});

	const [submitting, setSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState('');
	const [orderRef, setOrderRef] = useState('');

	const { addItem, closeCart, checkout, checkoutStatus } = useEcommerceCart();
	const navigate = useNavigate();
	const intent = useOrderIntent();

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const result = await getProductByHandle(MUG_PRODUCT_ID);
				if (!cancelled) setProduct(result);
			} catch (err) {
				if (!cancelled) setProductError(true);
			}
		})();
		return () => { cancelled = true; };
	}, []);

	const variant = product?.variants?.[0];
	const unitCents = variant?.price_in_cents ?? product?.price_in_cents ?? 0;
	const currencyInfo = variant?.currency_info;
	const unitFormatted = variant?.price_formatted || product?.price_formatted || formatCurrency(unitCents, currencyInfo);
	const totalFormatted = formatCurrency(unitCents * quantity, currencyInfo);
	const selectedDesign = useMemo(() => DESIGNS.find((d) => d.id === designId), [designId]);

	useEffect(() => {
		return () => {
			if (photoPreview) URL.revokeObjectURL(photoPreview);
		};
	}, [photoPreview]);

	function handleFile(file) {
		const error = validateFile(file);
		setPhotoError(error);
		if (error) return;
		if (photoPreview) URL.revokeObjectURL(photoPreview);
		setPhotoFile(file);
		setPhotoPreview(URL.createObjectURL(file));
	}

	function onFileChange(e) {
		const file = e.target.files?.[0];
		if (file) handleFile(file);
	}

	function onDrop(e) {
		e.preventDefault();
		setIsDragging(false);
		const file = e.dataTransfer.files?.[0];
		if (file) handleFile(file);
	}

	function removePhoto() {
		if (photoPreview) URL.revokeObjectURL(photoPreview);
		setPhotoFile(null);
		setPhotoPreview('');
		setPhotoError('');
		if (fileInputRef.current) fileInputRef.current.value = '';
	}

	function canAdvance() {
		if (step === 1) return !!photoFile;
		if (step === 2) return petName.trim().length > 0;
		if (step === 3) return !!designId;
		return true;
	}

	function next() {
		if (!canAdvance()) return;
		setStep((s) => Math.min(4, s + 1));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	function back() {
		setStep((s) => Math.max(1, s - 1));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	function validateCustomerFields() {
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

	async function addToCart() {
		if (!validateCustomerFields()) return;
		if (!photoFile || !product) return;

		setSubmitting(true);
		setSubmitError('');
		const ref = generateOrderRef();

		const fd = new FormData();
		fd.append('order_ref', ref);
		fd.append('customer_name', customerName.trim());
		fd.append('email', email.trim());
		fd.append('phone', phone.trim());
		fd.append('pet_name', petName.trim());
		fd.append('design', selectedDesign ? selectedDesign.name : designId);
		fd.append('mug_type', product.title);
		fd.append('quantity', String(quantity));
		fd.append('instructions', optionalMessage.trim());
		fd.append('status', 'pending');
		fd.append('payment_status', 'pending_payment');
		fd.append('photo', photoFile);

		try {
			await pb.collection('mug_orders').create(fd);
		} catch (err) {
			setSubmitting(false);
			setSubmitError('We could not save your order details. Please try again.');
			return;
		}

		// Add the real store product to the cart so the customer pays through the
		// existing checkout. The personalisation + photo are saved above.
		addItem({
			id: product.id,
			variant_id: variant?.id || product.id,
			variant_title: '',
			title: product.title,
			image: product.image,
			price_formatted: unitFormatted,
			price_amount: unitCents,
			currency: variant?.currency || product.currency,
			currency_info: currencyInfo,
			type: product?.type?.value,
			quantity,
			custom_fields: [],
				// custom_fields: [],
	order_ref: ref,
	pet_name: petName.trim(),
	design: selectedDesign ? selectedDesign.name : designId,
	instructions: optionalMessage.trim(),
	photo_refs: [{ kind: 'mug_order', order_ref: ref }],
		});
		if (intent === 'cart') {
			// "Add to Cart": back to the shop with the cart drawer open.
			setSubmitting(false);
			navigate('/shop');
			return;
		}
		// addItem opens the cart drawer by default; close it so the confirmation
		// screen (with the order reference) is what the customer sees.
		closeCart();

		setOrderRef(ref);
		setSubmitting(false);
		setStep(5);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>Custom Pet Photo Mug — Personalise &amp; Order | Pet Bunting</title>
				<meta name="description" content="Design your personalised pet photo mug. Upload your pet's photograph, add their name, choose a design style and add to cart with Pet Bunting." />
			</Helmet>
			<Page
				pageId="custom-mug"
				locale="system"
				style={{
					'--font-primary': "'Young Serif', serif",
					'--font-secondary': "'Hanken Grotesk', sans-serif",
				}}
				googleFontsHref="https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap"
				customFontsCss=""
			>
				<Header />
				<div className="page__blocks">
					<section className="pb-section pb-section--cream" id="custom-mug-builder">
						<div className="pb-container pb-container--narrow">
							<div className="pb-mug__head">
								<span className="pb-eyebrow">Personalised Pet Mugs</span>
								<h1 className="pb-h2">Design Your Custom Pet Photo Mug</h1>
								<p className="pb-lead">
									Personalise your mug with your pet&rsquo;s photograph, name and an available
									design style. Upload a clear photo, add your pet&rsquo;s name, choose a design,
									then review your personalisation and add to cart. Your photograph and
									personalisation details are saved with your order.
								</p>
							</div>

							{orderRef ? (
								<div className="pb-mug__confirmation">
									<div className="pb-mug__confirmation-icon" aria-hidden="true">&#10003;</div>
									<h2 className="pb-h3">Thank you for choosing Pet Bunting!</h2>
									<p className="pb-body">
										Your personalised pet mug has been added to your cart. We will review your
										photograph and personalisation details before preparing your special keepsake.
									</p>
									<div className="pb-mug__ref">
										<span className="pb-mug__ref-label">Order reference</span>
										<span className="pb-mug__ref-value">{orderRef}</span>
									</div>
									<p className="pb-mug__note">
										Complete checkout to confirm payment and we&rsquo;ll begin crafting your order.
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
										<Link to="/" className="pb-btn pb-btn--outline">Continue Shopping</Link>
									</div>
									{checkoutStatus === 'error' ? (
										<p className="pb-mug__error">Checkout could not start. You can complete payment from your cart.</p>
									) : null}
								</div>
							) : (
								<>
									<ol className="pb-mug__stepper">
										{STEP_LABELS.map((label, index) => {
											const n = index + 1;
											const stateClass = step === n
												? 'pb-mug__step--active'
												: step > n
													? 'pb-mug__step--done'
													: '';
											return (
												<li key={label} className={`pb-mug__step ${stateClass}`}>
													<span className="pb-mug__step-num">{step > n ? '✓' : n}</span>
													<span className="pb-mug__step-label">{label}</span>
												</li>
											);
										})}
									</ol>

									<div className="pb-mug__card">
										{productError ? (
											<p className="pb-mug__empty">We couldn't load the mug product. Please try again shortly.</p>
										) : null}

						{/* STEP 1 — Upload photo */}
						{step === 1 ? (
							<div className="pb-mug__step-content">
								<h2 className="pb-h3 pb-mug__step-title">Step 1 — Upload Your Pet&rsquo;s Photograph</h2>
								<p className="pb-body pb-mug__step-intro">
									Please upload a clear, high-quality photograph of your pet. A well-lit, sharp image
									produces the best printed result. Accepted formats: JPG, PNG and WEBP (max 10MB).
								</p>
								{photoPreview ? (
									<div className="pb-mug__preview">
										<div className="pb-mug__preview-media">
											<img src={photoPreview} alt="Your pet's photograph preview" />
										</div>
										<div className="pb-mug__preview-actions">
											<p className="pb-mug__preview-name">{photoFile?.name}</p>
											<div className="pb-btn-group">
												<button
													type="button"
													className="pb-btn pb-btn--outline pb-btn--sm"
													onClick={() => fileInputRef.current?.click()}
												>Replace photo</button>
												<button
													type="button"
													className="pb-btn pb-btn--outline pb-btn--sm"
													onClick={removePhoto}
												>Remove</button>
											</div>
										</div>
									</div>
								) : (
									<button
										type="button"
										className={`pb-mug__dropzone ${isDragging ? 'pb-mug__dropzone--drag' : ''}`}
										onClick={() => fileInputRef.current?.click()}
										onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
										onDragLeave={() => setIsDragging(false)}
										onDrop={onDrop}
									>
										<span className="pb-mug__dropzone-icon" aria-hidden="true">&#8679;</span>
										<span className="pb-mug__dropzone-title">Drag &amp; drop your pet's photo here</span>
										<span className="pb-mug__dropzone-text">or click to browse from your device</span>
										<span className="pb-mug__dropzone-hint">JPG, PNG or WEBP — up to 10MB</span>
									</button>
								)}
								<input
									ref={fileInputRef}
									type="file"
									accept="image/jpeg,image/png,image/webp"
									className="pb-mug__file-input"
									onChange={onFileChange}
								/>
								{photoError ? <p className="pb-mug__field-error">{photoError}</p> : null}
							</div>
						) : null}

						{/* STEP 2 — Pet's name */}
						{step === 2 ? (
							<div className="pb-mug__step-content">
								<h2 className="pb-h3 pb-mug__step-title">Step 2 — Enter Your Pet&rsquo;s Name</h2>
								<div className="pb-mug__name-grid">
									<div>
										<div className="pb-mug__field">
											<label className="pb-mug__field-label" htmlFor="pet-name">Pet's name <span className="pb-mug__req">*</span></label>
											<input
												id="pet-name"
												className="pb-mug__input"
												type="text"
												maxLength={60}
												value={petName}
												placeholder="e.g. Tuluo"
												onChange={(e) => setPetName(e.target.value)}
											/>
										</div>
										<div className="pb-mug__field">
											<label className="pb-mug__field-label" htmlFor="pet-message">Additional text or message (optional)</label>
											<textarea
												id="pet-message"
												className="pb-mug__textarea"
												maxLength={500}
												rows={4}
												value={optionalMessage}
												placeholder="Any extra personalisation instructions for our team…"
												onChange={(e) => setOptionalMessage(e.target.value)}
											/>
										</div>
									</div>
									<div className="pb-mug__live-preview">
										<div className="pb-mug__mock">
											<div className="pb-mug__mock-photo">
												{photoPreview ? (
													<img src={photoPreview} alt="" />
												) : (
													<span className="pb-mug__mock-placeholder">Your pet's photo</span>
												)}
											</div>
											<div className="pb-mug__mock-name">
												{petName.trim() ? petName.trim() : 'Your pet\'s name'}
											</div>
										</div>
										<p className="pb-mug__mock-caption">Live preview of your personalisation</p>
									</div>
								</div>
							</div>
						) : null}

						{/* STEP 3 — Select design */}
						{step === 3 ? (
							<div className="pb-mug__step-content">
								<h2 className="pb-h3 pb-mug__step-title">Step 3 — Select Your Design</h2>
								<p className="pb-body pb-mug__step-intro">
									Choose a design style for your mug. The example images below are illustrative and show each style; your finished mug is crafted from your uploaded photograph.
								</p>
								<div className="pb-mug__designs">
									{DESIGNS.map((d) => (
										<button
											key={d.id}
											type="button"
											className={`pb-mug__design ${designId === d.id ? 'pb-mug__design--selected' : ''}`}
											onClick={() => setDesignId(d.id)}
										>
											<div className="pb-mug__design-media">
												<img src={d.img} srcSet={d.srcset} sizes="(min-width: 921px) 33vw, (min-width: 561px) 50vw, 100vw" alt={d.name} loading="lazy" />
												{designId === d.id ? <span className="pb-mug__design-check" aria-hidden="true">✓</span> : null}
											</div>
											<div className="pb-mug__design-body">
												<span className="pb-mug__design-title">{d.name}</span>
												<span className="pb-mug__design-desc">{d.desc}</span>
											</div>
										</button>
									))}
								</div>
							</div>
						) : null}

						{/* STEP 4 — Review your personalisation */}
						{step === 4 ? (
							<div className="pb-mug__step-content">
								<h2 className="pb-h3 pb-mug__step-title">Step 4 — Review Your Personalisation</h2>
								<div className="pb-mug__summary">
									<div className="pb-mug__summary-row">
										<div className="pb-mug__summary-photo">
											{photoPreview ? <img src={photoPreview} alt="Your pet's photograph" /> : null}
										</div>
										<div className="pb-mug__summary-details">
											<dl className="pb-mug__summary-list">
												<div><dt>Mug</dt><dd>{product?.title || 'Custom Pet Photo Mug'}</dd></div>
												<div><dt>Pet's name</dt><dd>{petName.trim() || '—'}</dd></div>
												<div><dt>Design</dt><dd>{selectedDesign?.name || '—'}</dd></div>
												{optionalMessage.trim() ? (
													<div><dt>Instructions</dt><dd>{optionalMessage.trim()}</dd></div>
												) : null}
												<div><dt>Unit price</dt><dd>{unitFormatted}</dd></div>
												<div className="pb-mug__summary-total"><dt>Total</dt><dd>{totalFormatted}</dd></div>
											</dl>
										</div>
									</div>
									{selectedDesign ? (
										<div className="pb-mug__summary-design">
											<div className="pb-mug__summary-design-media">
												<img src={selectedDesign.img} srcSet={selectedDesign.srcset} sizes="220px" alt={selectedDesign.name} loading="lazy" />
											</div>
											<span className="pb-mug__summary-design-label">Illustrative example — {selectedDesign.name}</span>
										</div>
									) : null}
								</div>

								<div className="pb-mug__qty pb-mug__qty--review">
									<span className="pb-mug__field-label">Quantity</span>
									<div className="pb-mug__qty-controls">
										<button
											type="button"
											className="pb-mug__qty-btn"
											onClick={() => setQuantity((q) => Math.max(1, q - 1))}
											aria-label="Decrease quantity"
										>−</button>
										<span className="pb-mug__qty-value">{quantity}</span>
										<button
											type="button"
											className="pb-mug__qty-btn"
											onClick={() => setQuantity((q) => Math.min(50, q + 1))}
											aria-label="Increase quantity"
										>+</button>
									</div>
								</div>

								<div className="pb-mug__customer">
									<h3 className="pb-mug__customer-title">Your contact details</h3>
									<p className="pb-body pb-mug__step-intro">
										We use these to send your order confirmation and match your photograph to your payment.
									</p>
									<div className="pb-mug__customer-grid">
										<div className="pb-mug__field">
											<label className="pb-mug__field-label" htmlFor="cust-name">Full name <span className="pb-mug__req">*</span></label>
											<input
												id="cust-name"
												className="pb-mug__input"
												type="text"
												value={customerName}
												onChange={(e) => setCustomerName(e.target.value)}
											/>
											{formErrors.customerName ? <p className="pb-mug__field-error">{formErrors.customerName}</p> : null}
										</div>
										<div className="pb-mug__field">
											<label className="pb-mug__field-label" htmlFor="cust-email">Email address <span className="pb-mug__req">*</span></label>
											<input
												id="cust-email"
												className="pb-mug__input"
												type="email"
												value={email}
												onChange={(e) => setEmail(e.target.value)}
											/>
											{formErrors.email ? <p className="pb-mug__field-error">{formErrors.email}</p> : null}
										</div>
										<div className="pb-mug__field">
											<label className="pb-mug__field-label" htmlFor="cust-phone">Contact number</label>
											<input
												id="cust-phone"
												className="pb-mug__input"
												type="tel"
												value={phone}
												onChange={(e) => setPhone(e.target.value)}
											/>
											{formErrors.phone ? <p className="pb-mug__field-error">{formErrors.phone}</p> : null}
										</div>
									</div>
								</div>

								{submitError ? <p className="pb-mug__error">{submitError}</p> : null}

								<div className="pb-mug__nav">
									<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
									<button
										type="button"
										className="pb-btn pb-btn--primary"
										disabled={submitting}
										onClick={addToCart}
									>
										{submitting ? 'Adding to cart…' : 'Add to Cart'}
									</button>
								</div>
							</div>
						) : null}

						{/* Shared nav for steps 1–3 */}
						{step >= 1 && step <= 3 ? (
							<div className="pb-mug__nav">
								{step > 1 ? (
									<button type="button" className="pb-btn pb-btn--outline" onClick={back}>Back</button>
								) : <span />}
								<button
									type="button"
									className="pb-btn pb-btn--primary"
									disabled={!canAdvance()}
									onClick={next}
								>
									Continue
								</button>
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
