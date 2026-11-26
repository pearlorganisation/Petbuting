import React from 'react';

export default function Section1() {
	return (
		<section className="pb-hero" id="hero" style={{ minHeight: '56vh' }}>
			<div className="pb-hero__inner" style={{ gridTemplateColumns: '1fr', textAlign: 'center', paddingTop: '130px' }}>
				<div className="pb-hero__content" style={{ margin: '0 auto', maxWidth: 720 }}>
					<span className="pb-eyebrow pb-eyebrow--burgundy">Verified Wear Reports</span>
					<h1 className="pb-hero__title">Tested by mud, claws &amp; <span className="pb-em">wash cycles</span></h1>
					<p className="pb-hero__text">
						We are gathering genuine, unvarnished feedback from multi-dog homes, active hikers and senior cat
						adopters. Real stories from real pet families will appear here as our community grows.
					</p>
					<div className="pb-btn-group" style={{ justifyContent: 'center' }}>
						<a href="/shop" className="pb-btn pb-btn--primary">Explore the Collection</a>
					</div>
				</div>
			</div>
		</section>
	);
}
