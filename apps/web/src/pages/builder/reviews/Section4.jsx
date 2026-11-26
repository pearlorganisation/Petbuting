import React from 'react';

export default function Section4() {
	return (
		<section className="pb-rv-section" style={{ background: 'var(--rv-bg)' }}>
			<div className="pb-rv-container">
				<div className="pb-rv-cta">
					<h2>Find the perfect gift for your furry companion</h2>
					<p>
						Browse our personalised pet tags, custom photo mugs and beautifully wrapped gift
						packages — crafted with love in Australia.
					</p>
					<div className="pb-rv-btn-group">
						<a href="/shop" className="pb-rv-btn pb-rv-btn--gold">Shop the Collection</a>
						<a href="/contact" className="pb-rv-btn pb-rv-btn--outline">Contact Us</a>
					</div>
				</div>
			</div>
		</section>
	);
}
