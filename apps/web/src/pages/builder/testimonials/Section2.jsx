import React from 'react';

export default function Section2() {
	return (
		<section className="pb-section pb-section--cream" id="spotlight">
			<div className="pb-container pb-container--narrow" style={{ textAlign: 'center' }}>
				<span className="pb-eyebrow">Our Promise</span>
				<h2 className="pb-h2">Built to survive genuine play</h2>
				<p className="pb-lead" style={{ marginTop: 24 }}>
					Every Pet Bunting product is crafted from proven materials — solid hardware, natural timber and
					premium ceramics — chosen to withstand daily life with energetic pets. We stand behind what we make,
					and we can't wait to share what our customers have to say.
				</p>
				<div className="pb-promo-grid" style={{ marginTop: 48, textAlign: 'left' }}>
					<div className="pb-promo-card">
						<div className="pb-promo-card__tag">Materials</div>
						<h3 className="pb-promo-card__title">Proven &amp; Safe</h3>
						<p className="pb-promo-card__text">Non-toxic, pet-safe materials chosen for durability and comfort.</p>
					</div>
					<div className="pb-promo-card pb-promo-card--burgundy">
						<div className="pb-promo-card__tag">Craftsmanship</div>
						<h3 className="pb-promo-card__title">Made with Care</h3>
						<p className="pb-promo-card__text">Each piece is finished by hand and inspected before it ships.</p>
					</div>
					<div className="pb-promo-card">
						<div className="pb-promo-card__tag">Guarantee</div>
						<h3 className="pb-promo-card__title">30-Day Promise</h3>
						<p className="pb-promo-card__text">Not right? Return or exchange within thirty days, no fuss.</p>
					</div>
				</div>
			</div>
		</section>
	);
}
