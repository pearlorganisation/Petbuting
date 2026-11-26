import React from 'react';
import { Truck, Zap, Clock, MapPin } from 'lucide-react';

const DELIVERY = [
	{
		icon: Truck,
		title: 'Standard Delivery',
		time: 'Approximately 7 days',
		text: 'Reliable standard shipping for ready-to-order personalised products across Australia. Times are estimates and may vary.',
	},
	{
		icon: Zap,
		title: 'Express Delivery',
		time: 'Approximately 2–3 business days',
		text: 'Faster dispatch for urgent orders, subject to availability and an additional charge.',
	},
	{
		icon: Clock,
		title: 'Custom Orders',
		time: 'Approximately 7–10 business days',
		text: 'Bespoke and personalised pieces are crafted to order and take a little longer. Times are estimates.',
	},
];

const LOCATIONS = ['Fyshwick', 'Queanbeyan Riverside', 'Googong'];

export default function Section5() {
	return (
		<section className="pb-ct-section pb-ct-section--beige" id="delivery-collection">
			<div className="pb-ct-container">
				<div className="pb-ct-section-head">
					<span className="pb-ct-eyebrow">Delivery &amp; Collection</span>
					<h2 className="pb-ct-h2">Delivery &amp; Collection</h2>
					<p className="pb-ct-lead pb-ct-lead--center">
						We want your personalised Pet Bunting products to reach you safely and conveniently.
					</p>
				</div>

				<div className="pb-ct-delivery-grid">
					{DELIVERY.map((d) => {
						const Icon = d.icon;
						return (
							<div key={d.title} className="pb-ct-delivery-card">
								<div className="pb-ct-delivery-card__icon">
									<Icon strokeWidth={1.6} />
								</div>
								<h3 className="pb-ct-delivery-card__title">{d.title}</h3>
								<div className="pb-ct-delivery-card__time">{d.time}</div>
								<p className="pb-ct-delivery-card__text">{d.text}</p>
							</div>
						);
					})}
				</div>

				<div className="pb-ct-collect">
					<div>
						<h3 className="pb-ct-collect__title">Collection Locations</h3>
						<p className="pb-ct-collect__text">
							Collection may be available in the Canberra region. Please contact us before ordering to
							confirm availability, locations and collection details.
						</p>
					</div>
					<ul className="pb-ct-collect__list">
						{LOCATIONS.map((loc) => (
							<li key={loc} className="pb-ct-collect__item">
								<span className="pb-ct-collect__pin">
									<MapPin strokeWidth={1.8} />
								</span>
								{loc}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
