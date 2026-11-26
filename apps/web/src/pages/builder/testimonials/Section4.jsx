import React from 'react';

export default function Section4() {
	return (
		<section className="pb-section pb-section--burgundy" id="shop-close">
			<div className="pb-container">
				<div className="pb-cta-band">
					<h2 className="pb-h2 pb-h2--cream">Built for companion animal longevity</h2>
					<p className="pb-lead pb-lead--cream" style={{ marginBottom: 32 }}>
						Browse our complete range of personalised pet tags, custom photo mugs and beautifully wrapped gifts.
					</p>
					<div className="pb-btn-group" style={{ justifyContent: 'center' }}>
						<a href="/shop" className="pb-btn pb-btn--gold">Explore the Collection</a>
						<a href="/contact" className="pb-btn pb-btn--outline-cream">Contact Us</a>
					</div>
				</div>
			</div>
		</section>
	);
}
