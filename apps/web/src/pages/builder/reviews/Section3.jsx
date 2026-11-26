import React, { useState } from 'react';
import pb from '@/lib/pocketbaseClient';
import { REVIEW_CATEGORIES } from './helpers';

const INITIAL = {
	customer_name: '',
	email: '',
	product_purchased: '',
	category: '',
	rating: 0,
	review_title: '',
	review_body: '',
};

export default function Section3({ onSubmitted }) {
	const [form, setForm] = useState(INITIAL);
	const [photo, setPhoto] = useState(null);
	const [errors, setErrors] = useState({});
	const [busy, setBusy] = useState(false);
	const [submitError, setSubmitError] = useState(null);
	const [done, setDone] = useState(false);

	const set = (field) => (e) => {
		setForm((prev) => ({ ...prev, [field]: e.target.value }));
		setErrors((prev) => ({ ...prev, [field]: undefined }));
	};

	const validate = () => {
		const next = {};
		if (!form.customer_name.trim()) next.customer_name = 'Please enter your name.';
		if (!form.email.trim()) next.email = 'Please enter your email.';
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
			next.email = 'Please enter a valid email address.';
		if (!form.product_purchased.trim())
			next.product_purchased = 'Please tell us which product you purchased.';
		if (!form.category) next.category = 'Please choose a category.';
		if (!form.rating || form.rating < 1) next.rating = 'Please select a star rating.';
		if (!form.review_title.trim()) next.review_title = 'Please add a review title.';
		if (!form.review_body.trim()) next.review_body = 'Please write your review.';
		setErrors(next);
		return Object.keys(next).length === 0;
	};

	const onSubmit = async (e) => {
		e.preventDefault();
		setSubmitError(null);
		if (!validate()) return;
		setBusy(true);
		try {
			const fd = new FormData();
			fd.append('customer_name', form.customer_name.trim());
			fd.append('email', form.email.trim());
			fd.append('product_purchased', form.product_purchased.trim());
			fd.append('category', form.category);
			fd.append('rating', String(form.rating));
			fd.append('review_title', form.review_title.trim());
			fd.append('review_body', form.review_body.trim());
			if (photo) fd.append('pet_photo', photo);
			await pb.collection('reviews').create(fd);
			setForm(INITIAL);
			setPhoto(null);
			setDone(true);
			if (onSubmitted) onSubmitted();
		} catch (err) {
			const status = err && err.status;
			if (status === 429) {
				setSubmitError('You’ve submitted several reviews recently. Please try again in a few minutes.');
			} else {
				setSubmitError('Something went wrong submitting your review. Please try again shortly.');
			}
		} finally {
			setBusy(false);
		}
	};

	return (
		<section className="pb-rv-section" id="write-review" style={{ background: 'var(--rv-bg-soft)' }}>
			<div className="pb-rv-container">
				<div className="pb-rv-form-wrap">
					{done ? (
						<div className="pb-rv-form-success">
							<div className="pb-rv-form-success__icon">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
									<path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							</div>
							<h3>Thank you for your review</h3>
							<p>
								Your review has been submitted and is now awaiting moderation. Once approved by our
								team it will appear here for other pet families to read. Thank you for sharing your
								Pet Bunting experience.
							</p>
							<button
								type="button"
								className="pb-rv-btn pb-rv-btn--outline pb-rv-btn--sm"
								onClick={() => setDone(false)}
							>
								Write another review
							</button>
						</div>
					) : (
						<form onSubmit={onSubmit} noValidate>
							<div className="pb-rv-form-head">
								<h2>Share Your Pet Bunting Experience</h2>
								<p>
									We would love to hear what you and your furry friend think about your Pet
									Bunting purchase.
								</p>
							</div>

							<div className="pb-rv-form-grid">
								<div className="pb-rv-field">
									<label htmlFor="rv-name">
										Your name <span className="pb-rv-req">*</span>
									</label>
									<input
										id="rv-name"
										className="pb-rv-input"
										type="text"
										value={form.customer_name}
										onChange={set('customer_name')}
										maxLength={120}
										placeholder="e.g. Sarah"
									/>
									{errors.customer_name ? (
										<span className="pb-rv-field-error">{errors.customer_name}</span>
									) : null}
								</div>

								<div className="pb-rv-field">
									<label htmlFor="rv-email">
										Email address <span className="pb-rv-req">*</span>
									</label>
									<input
										id="rv-email"
										className="pb-rv-input"
										type="email"
										value={form.email}
										onChange={set('email')}
										maxLength={120}
										placeholder="you@example.com"
									/>
									{errors.email ? (
										<span className="pb-rv-field-error">{errors.email}</span>
									) : null}
								</div>

								<div className="pb-rv-field">
									<label htmlFor="rv-product">
										Product purchased <span className="pb-rv-req">*</span>
									</label>
									<input
										id="rv-product"
										className="pb-rv-input"
										type="text"
										value={form.product_purchased}
										onChange={set('product_purchased')}
										maxLength={200}
										placeholder="e.g. Personalised Metal Pet Tag"
									/>
									{errors.product_purchased ? (
										<span className="pb-rv-field-error">{errors.product_purchased}</span>
									) : null}
								</div>

								<div className="pb-rv-field">
									<label htmlFor="rv-category">
										Category <span className="pb-rv-req">*</span>
									</label>
									<select
										id="rv-category"
										className="pb-rv-select"
										value={form.category}
										onChange={set('category')}
									>
										<option value="">Select a category…</option>
										{REVIEW_CATEGORIES.filter((c) => c.key !== 'all').map((c) => (
											<option key={c.key} value={c.key}>
												{c.label}
											</option>
										))}
									</select>
									{errors.category ? (
										<span className="pb-rv-field-error">{errors.category}</span>
									) : null}
								</div>

								<div className="pb-rv-field pb-rv-field--full">
									<label>
										Your rating <span className="pb-rv-req">*</span>
									</label>
									<div className="pb-rv-rating-input" role="radiogroup" aria-label="Star rating">
										{[1, 2, 3, 4, 5].map((n) => (
											<button
												key={n}
												type="button"
												className={`pb-rv-rating-star${n <= form.rating ? ' pb-rv-rating-star--on' : ''}`}
												onClick={() => {
													setForm((prev) => ({ ...prev, rating: n }));
													setErrors((prev) => ({ ...prev, rating: undefined }));
												}}
												aria-label={`${n} star${n > 1 ? 's' : ''}`}
												aria-checked={form.rating === n}
												role="radio"
											>
												<svg viewBox="0 0 24 24" fill={n <= form.rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
													<path d="M12 2.5l2.95 5.98 6.6.96-4.77 4.65 1.13 6.57L12 17.55l-5.91 3.11 1.13-6.57L2.45 9.44l6.6-.96L12 2.5z" />
												</svg>
											</button>
										))}
									</div>
									{errors.rating ? (
										<span className="pb-rv-field-error">{errors.rating}</span>
									) : null}
								</div>

								<div className="pb-rv-field pb-rv-field--full">
									<label htmlFor="rv-title">
										Review title <span className="pb-rv-req">*</span>
									</label>
									<input
										id="rv-title"
										className="pb-rv-input"
										type="text"
										value={form.review_title}
										onChange={set('review_title')}
										maxLength={200}
										placeholder="Summarise your experience"
									/>
									{errors.review_title ? (
										<span className="pb-rv-field-error">{errors.review_title}</span>
									) : null}
								</div>

								<div className="pb-rv-field pb-rv-field--full">
									<label htmlFor="rv-body">
										Your review <span className="pb-rv-req">*</span>
									</label>
									<textarea
										id="rv-body"
										className="pb-rv-textarea"
										value={form.review_body}
										onChange={set('review_body')}
										maxLength={2000}
										placeholder="Tell us about your pet and your Pet Bunting experience…"
									/>
									{errors.review_body ? (
										<span className="pb-rv-field-error">{errors.review_body}</span>
									) : null}
								</div>

								<div className="pb-rv-field pb-rv-field--full">
									<label htmlFor="rv-photo">Pet photograph (optional)</label>
									<input
										id="rv-photo"
										className="pb-rv-file"
										type="file"
										accept="image/jpeg,image/png,image/webp"
										onChange={(e) => setPhoto(e.target.files[0] || null)}
									/>
									<span className="pb-rv-file-hint">
										JPG, PNG or WebP — up to 10&nbsp;MB. Your photo may be shown alongside your
										approved review.
									</span>
								</div>
							</div>

							{submitError ? <div className="pb-rv-form-error">{submitError}</div> : null}

							<div className="pb-rv-form-actions">
								<button type="submit" className="pb-rv-btn pb-rv-btn--primary" disabled={busy}>
									{busy ? 'Submitting…' : 'Submit Review'}
								</button>
							</div>

							<p className="pb-rv-privacy">
								By submitting a review you agree that your name, review text and pet photograph may
								be displayed on the Pet Bunting website once approved by our moderation team. Your
								email address is never published — it is used only to verify your submission and
								contact you about your review if needed. All reviews are moderated before they appear.
							</p>
						</form>
					)}
				</div>
			</div>
		</section>
	);
}
