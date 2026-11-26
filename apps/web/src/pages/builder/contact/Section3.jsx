import React, { useState } from 'react';
import pb from '@/lib/pocketbaseClient';

const ENQUIRY_TYPES = [
	'General Enquiry',
	'Existing Order',
	'Personalised Metal Name Tags',
	'Wooden Name Tags',
	'Custom Printed Mugs',
	'Pet Accessories',
	'Personalised Gift Packages',
	'Delivery and Collection',
	'Other',
];

const INITIAL = {
	name: '',
	email: '',
	phone: '',
	enquiry_type: '',
	order_number: '',
	message: '',
};

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const MAX_SIZE = 10 * 1024 * 1024;

export default function Section3() {
	const [form, setForm] = useState(INITIAL);
	const [attachment, setAttachment] = useState(null);
	const [errors, setErrors] = useState({});
	const [busy, setBusy] = useState(false);
	const [submitError, setSubmitError] = useState(null);
	const [done, setDone] = useState(false);

	const set = (field) => (e) => {
		setForm((prev) => ({ ...prev, [field]: e.target.value }));
		setErrors((prev) => ({ ...prev, [field]: undefined }));
	};

	const onFile = (e) => {
		const file = e.target.files?.[0] || null;
		setAttachment(file);
		setErrors((prev) => ({ ...prev, attachment: undefined }));
	};

	const validate = () => {
		const next = {};
		if (!form.name.trim()) next.name = 'Please enter your full name.';
		if (!form.email.trim()) next.email = 'Please enter your email address.';
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
			next.email = 'Please enter a valid email address.';
		if (form.phone.trim() && !/^[0-9 +()\-]{6,}$/.test(form.phone.trim()))
			next.phone = 'Please enter a valid contact number.';
		if (!form.enquiry_type) next.enquiry_type = 'Please select an enquiry type.';
		if (!form.message.trim()) next.message = 'Please tell us how we can help.';
		if (attachment) {
			if (!ACCEPTED.includes(attachment.type))
				next.attachment = 'Unsupported file. Please upload a JPG, PNG, WEBP image or PDF.';
			else if (attachment.size > MAX_SIZE)
				next.attachment = 'That file is too large. Please upload a file 10MB or smaller.';
		}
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
			fd.append('name', form.name.trim());
			fd.append('email', form.email.trim());
			fd.append('phone', form.phone.trim());
			fd.append('enquiry_type', form.enquiry_type);
			fd.append('order_number', form.order_number.trim());
			fd.append('message', form.message.trim());
			fd.append('submitted_at', new Date().toISOString());
			if (attachment) fd.append('attachment', attachment);
			await pb.collection('contact_form').create(fd);
			setForm(INITIAL);
			setAttachment(null);
			setDone(true);
		} catch (err) {
			const status = err && err.status;
			if (status === 429) {
				setSubmitError('You’ve sent several messages recently. Please try again in a few minutes.');
			} else {
				setSubmitError('Something went wrong sending your message. Please try again shortly.');
			}
		} finally {
			setBusy(false);
		}
	};

	return (
		<section className="pb-ct-section pb-ct-section--beige" id="contact-form">
			<div className="pb-ct-container">
				<div className="pb-ct-section-head">
					<span className="pb-ct-eyebrow">Send Us a Message</span>
					<h2 className="pb-ct-h2">We&rsquo;d Love to Hear From You</h2>
					<p className="pb-ct-lead pb-ct-lead--center">
						Tell us how we can help. We&rsquo;d love to hear from you and will do our best to assist.
					</p>
				</div>

				<div className="pb-ct-form-wrap">
					{done ? (
						<div className="pb-ct-form-success">
							<div className="pb-ct-form-success__icon">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
									<path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							</div>
							<h3>Thank you for contacting Pet Bunting!</h3>
							<p>
								Your message has been received. We appreciate your interest and look forward to
								helping. Our team will reply within four business hours.
							</p>
							<button
								type="button"
								className="pb-ct-btn pb-ct-btn--outline pb-ct-btn--sm"
								onClick={() => setDone(false)}
							>
								Send another message
							</button>
						</div>
					) : (
						<form onSubmit={onSubmit} noValidate>
							<div className="pb-ct-form-grid">
								<div className="pb-ct-field">
									<label htmlFor="ct-name">
										Full Name <span className="pb-ct-req">*</span>
									</label>
									<input
										id="ct-name"
										className="pb-ct-input"
										type="text"
										value={form.name}
										onChange={set('name')}
										maxLength={120}
										placeholder="Enter your full name"
									/>
									{errors.name ? <span className="pb-ct-field-error">{errors.name}</span> : null}
								</div>

								<div className="pb-ct-field">
									<label htmlFor="ct-email">
										Email Address <span className="pb-ct-req">*</span>
									</label>
									<input
										id="ct-email"
										className="pb-ct-input"
										type="email"
										value={form.email}
										onChange={set('email')}
										maxLength={120}
										placeholder="Enter your email address"
									/>
									{errors.email ? <span className="pb-ct-field-error">{errors.email}</span> : null}
								</div>

								<div className="pb-ct-field">
									<label htmlFor="ct-phone">Phone Number</label>
									<input
										id="ct-phone"
										className="pb-ct-input"
										type="tel"
										value={form.phone}
										onChange={set('phone')}
										maxLength={40}
										placeholder="Enter your contact number"
									/>
									{errors.phone ? <span className="pb-ct-field-error">{errors.phone}</span> : null}
								</div>

								<div className="pb-ct-field">
									<label htmlFor="ct-enquiry">
										Enquiry Type <span className="pb-ct-req">*</span>
									</label>
									<select
										id="ct-enquiry"
										className="pb-ct-select"
										value={form.enquiry_type}
										onChange={set('enquiry_type')}
									>
										<option value="">Select an enquiry type…</option>
										{ENQUIRY_TYPES.map((t) => (
											<option key={t} value={t}>{t}</option>
										))}
									</select>
									{errors.enquiry_type ? <span className="pb-ct-field-error">{errors.enquiry_type}</span> : null}
								</div>

								<div className="pb-ct-field pb-ct-field--full">
									<label htmlFor="ct-order">Order Number</label>
									<input
										id="ct-order"
										className="pb-ct-input"
										type="text"
										value={form.order_number}
										onChange={set('order_number')}
										maxLength={60}
										placeholder="Enter your order number if applicable"
									/>
								</div>

								<div className="pb-ct-field pb-ct-field--full">
									<label htmlFor="ct-message">
										Message <span className="pb-ct-req">*</span>
									</label>
									<textarea
										id="ct-message"
										className="pb-ct-textarea"
										value={form.message}
										onChange={set('message')}
										maxLength={3000}
										placeholder="Please tell us how we can help you..."
									/>
									{errors.message ? <span className="pb-ct-field-error">{errors.message}</span> : null}
								</div>

								<div className="pb-ct-field pb-ct-field--full">
									<label htmlFor="ct-file">Photograph or File Attachment (optional)</label>
									<input
										id="ct-file"
										className="pb-ct-file"
										type="file"
										accept="image/jpeg,image/png,image/webp,application/pdf"
										onChange={onFile}
									/>
									<span className="pb-ct-file-hint">
										JPG, PNG, WEBP or PDF — up to 10&nbsp;MB. Share product inspiration or a reference photograph.
									</span>
									{errors.attachment ? <span className="pb-ct-field-error">{errors.attachment}</span> : null}
								</div>
							</div>

							{submitError ? <div className="pb-ct-form-error">{submitError}</div> : null}

							<div className="pb-ct-form-actions">
								<button type="submit" className="pb-ct-btn pb-ct-btn--primary" disabled={busy}>
									{busy ? 'Sending…' : 'Send Message'}
								</button>
							</div>

							<p className="pb-ct-privacy">
								Your information will only be used to respond to your enquiry and provide customer
								support. We respect your privacy and will never share your details.
							</p>
						</form>
					)}
				</div>
			</div>
		</section>
	);
}
