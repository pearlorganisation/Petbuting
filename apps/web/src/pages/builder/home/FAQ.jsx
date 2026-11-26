import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const FAQS = [
	{
		q: 'How do I order a personalised pet tag?',
		a: 'Browse our personalised pet tag collection, choose your preferred design and provide the required personalisation details when ordering.',
	},
	{
		q: "Can I customise a mug with my pet's photo?",
		a: 'Yes. Use the Custom Mug builder to upload your pet’s photograph, add their name and choose a design before placing your order.',
	},
	{
		q: 'How long do orders take?',
		a: 'Standard orders take approximately 7 business days and custom or bundled orders approximately 7–10 business days. These are estimates and may vary. Contact us about express options if you need your order sooner.',
	},
	{
		q: 'Do you ship across Australia?',
		a: 'Yes, we ship Australia-wide. Collection may be available in the Canberra region — please contact us before ordering to confirm availability and details.',
	},
	{
		q: 'How do I contact you?',
		a: 'Use our contact form, email hello@petbunting.com, or chat with us on WhatsApp using the button at the bottom of the page.',
	},
];

export default function FAQ() {
	const [open, setOpen] = useState(0);

	return (
		<section className="pb-section pb-section--ivory" id="faq">
			<div className="pb-container pb-container--narrow">
				<div className="pb-section-head">
					<span className="pb-eyebrow">FAQ</span>
					<h2 className="pb-h2">Frequently asked questions</h2>
					<p className="pb-lead">
						A few quick answers to help you order with confidence. Need something else? We’re happy to help.
					</p>
				</div>

				<div className="pb-faq-list">
					{FAQS.map((item, i) => {
						const isOpen = open === i;
						return (
							<div key={item.q} className={`pb-faq-item${isOpen ? ' pb-faq-item--open' : ''}`}>
								<button
									type="button"
									className="pb-faq-item__q"
									onClick={() => setOpen(isOpen ? -1 : i)}
									aria-expanded={isOpen}
								>
									<span>{item.q}</span>
									<Plus className="pb-faq-item__icon" strokeWidth={1.8} />
								</button>
								<div className="pb-faq-item__a" style={{ maxHeight: isOpen ? 320 : 0 }}>
									<div className="pb-faq-item__a-inner">{item.a}</div>
								</div>
							</div>
						);
					})}
				</div>

				<div className="pb-faq-cta">
					<a href="/contact" className="pb-btn pb-btn--outline">Contact Us</a>
				</div>
			</div>
		</section>
	);
}
