import React from 'react';

const CTA_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/083c75fd-51fe-47c6-88fc-ab5866f0d2e2.png';

export default function Section7() {
	return (
		<section className="pb-ct-section pb-ct-section--beige" id="contact-cta">
			<div className="pb-ct-container">
				<div className="pb-ct-cta">
					<div className="pb-ct-cta__media">
						<img
							src={CTA_IMG}
							alt="A golden retriever and two cats together, representing the pets Pet Bunting creates for"
							loading="lazy"
						/>
					</div>
					<div className="pb-ct-cta__content">
						<span className="pb-ct-eyebrow">Let&rsquo;s Create Together</span>
						<h2 className="pb-ct-h2">Let&rsquo;s Create Something Special for Your Pet</h2>
						<p className="pb-ct-lead">
							Every pet deserves something unique. Whether it&rsquo;s a personalised name tag, a custom
							mug or a thoughtful gift, Pet Bunting is here to make it special.
						</p>
						<div className="pb-ct-btn-group" style={{ justifyContent: 'flex-start' }}>
							<a href="#contact-form" className="pb-ct-btn pb-ct-btn--primary">Contact Us</a>
							<a href="/shop" className="pb-ct-btn pb-ct-btn--outline">Shop the Collection</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
