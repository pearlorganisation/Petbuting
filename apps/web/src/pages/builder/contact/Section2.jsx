import React from 'react';
import { Mail, Package, Gift } from 'lucide-react';

const CARDS = [
	{
		icon: Mail,
		title: 'General Enquiries',
		text: "Have a question about Pet Bunting or our products? We're happy to help you find exactly what you're looking for.",
		label: 'hello@petbunting.com',
		href: 'mailto:hello@petbunting.com',
	},
	{
		icon: Package,
		title: 'Order Support',
		text: "Need assistance with an existing order, personalisation, delivery or collection? Contact us and we'll help you.",
		label: 'hello@petbunting.com',
		href: 'mailto:hello@petbunting.com',
	},
	{
		icon: Gift,
		title: 'Custom Orders',
		text: 'Have a special idea for your furry companion? Contact us about personalised metal tags, wooden tags, custom mugs and gift packages.',
		label: 'hello@petbunting.com',
		href: 'mailto:hello@petbunting.com',
	},
];

export default function Section2() {
	return (
		<section className="pb-ct-section pb-ct-section--soft" id="contact-info">
			<div className="pb-ct-container">
				<div className="pb-ct-info-grid">
					{CARDS.map((c) => {
						const Icon = c.icon;
						return (
							<div key={c.title} className="pb-ct-info-card">
								<div className="pb-ct-info-card__icon">
									<Icon strokeWidth={1.6} />
								</div>
								<h3 className="pb-ct-info-card__title">{c.title}</h3>
								<p className="pb-ct-info-card__text">{c.text}</p>
								<a href={c.href} className="pb-ct-info-card__link">
									<Mail strokeWidth={1.8} />
									{c.label}
								</a>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
