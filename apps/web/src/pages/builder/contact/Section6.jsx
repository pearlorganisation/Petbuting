import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const FAQS = [
	{
		q: 'How can I order personalised pet name tags?',
		a: "Browse our personalised pet tag collection, select your preferred design and provide the required personalisation details when ordering.",
	},
	{
		q: 'Can I personalise both sides of my name tag?',
		a: "Yes, our name tag personalisation options can accommodate details on both sides where supported by the selected product.",
	},
	{
		q: "Can I order a custom mug with my pet's photograph?",
		a: "Yes! We offer personalised mugs featuring your favourite pet photographs. You can provide your image and personalisation preferences through the product ordering process.",
	},
	{
		q: 'How long does delivery take?',
		a: "Standard orders generally take approximately 7 days. Express orders take approximately 2–3 business days, while custom orders may take approximately 7–10 business days.",
	},
	{
		q: 'Do you offer express delivery?',
		a: "Yes, express delivery options are available. Please check the available delivery options when placing your order.",
	},
	{
		q: 'Where can I collect my order?',
		a: "We offer collection arrangements in Fyshwick, Queanbeyan Riverside and Googong. Please contact us to confirm the collection details.",
	},
	{
		q: 'How can I check an existing order?',
		a: "Contact our customer support team with your order number and email address so we can assist you.",
	},
	{
		q: 'Can I request a special gift package?',
		a: "Absolutely! Contact us to discuss personalised gift packages and special requirements.",
	},
];

export default function Section6() {
	const [open, setOpen] = useState(0);

	return (
		<section className="pb-ct-section pb-ct-section--soft" id="faq">
			<div className="pb-ct-container">
				<div className="pb-ct-section-head">
					<span className="pb-ct-eyebrow">FAQ</span>
					<h2 className="pb-ct-h2">Frequently Asked Questions</h2>
					<p className="pb-ct-lead pb-ct-lead--center">
						Find quick answers to some of our most common customer questions.
					</p>
				</div>

				<div className="pb-ct-faq-list">
					{FAQS.map((item, i) => {
						const isOpen = open === i;
						return (
							<div key={item.q} className={`pb-ct-faq-item${isOpen ? ' pb-ct-faq-item--open' : ''}`}>
								<button
									type="button"
									className="pb-ct-faq-item__q"
									onClick={() => setOpen(isOpen ? -1 : i)}
									aria-expanded={isOpen}
								>
									<span>{item.q}</span>
									<Plus className="pb-ct-faq-item__icon" strokeWidth={1.8} />
								</button>
								<div
									className="pb-ct-faq-item__a"
									style={{ maxHeight: isOpen ? 400 : 0 }}
								>
									<div className="pb-ct-faq-item__a-inner">{item.a}</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
