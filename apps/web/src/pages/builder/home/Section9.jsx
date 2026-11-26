import React from 'react';

const DELIVERY_OPTIONS = [
	{ title: 'Standard Orders', time: 'Approx. 7 business days', text: 'Simple, non-customised orders dispatched promptly. Times are estimates and may vary.' },
	{ title: 'Express Delivery', time: 'Approx. 2–3 business days', text: 'Faster dispatch for urgent orders, subject to availability and an additional charge.' },
	{ title: 'Customised & Bundle Orders', time: 'Approx. 7–10 business days', text: 'Personalised and bundled pieces are crafted to order and take a little longer. Times are estimates.' },
];

const COLLECT = [
	'Fyshwick, Canberra',
	'Queanbeyan Riverside',
	'Googong',
];

export default function Section9() {
	return (
		<section className="pb-section pb-section--ivory" id="delivery">
			<div className="pb-container">
				<div className="pb-section-head">
					<span className="pb-eyebrow">Delivery &amp; Click &amp; Collect</span>
					<h2 className="pb-h2">Australian delivery, your way</h2>
					<p className="pb-lead">
						We ship across Australia and offer convenient click &amp; collect from selected Canberra-region locations.
					</p>
				</div>
				<div className="pb-delivery-grid">
					<div className="pb-delivery-options">
						{DELIVERY_OPTIONS.map((d) => (
							<div key={d.title} className="pb-delivery-option">
								<div>
									<div className="pb-delivery-option__title">{d.title}</div>
									<div className="pb-delivery-option__time">{d.time}</div>
									<p className="pb-delivery-option__text">{d.text}</p>
								</div>
							</div>
						))}
					</div>
					<div className="pb-collect-card">
						<h3>Click &amp; Collect</h3>
						<p>Collection may be available in the Canberra region. Please contact us before ordering to confirm availability, locations and collection details.</p>
						<ul className="pb-collect-list">
							{COLLECT.map((c) => (
								<li key={c}>
									<span className="pb-collect-list__pin" dangerouslySetInnerHTML={{ __html: '&#9733;' }} />
									{c}
								</li>
							))}
						</ul>
						<p style={{ fontSize: 12, fontStyle: 'italic', color: 'rgba(250,245,238,0.5)', marginTop: 16 }}>
							Collection is not guaranteed — please confirm with us before placing your order.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
