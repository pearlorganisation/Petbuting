import React from 'react';

export default function Section3() {
	return (
		<section className="pb-section pb-section--ivory" id="voices">
			<div className="pb-container">
				<div className="pb-section-head">
					<span className="pb-eyebrow">Customer Voices</span>
					<h2 className="pb-h2">Reviews coming soon</h2>
					<p className="pb-lead">
						We believe in honest, verified reviews. As Pet Bunting grows, genuine feedback from our customers
						will be displayed here — not invented testimonials or ratings.
					</p>
				</div>
				<div style={{ textAlign: 'center', maxWidth: 480, margin: '0 auto', padding: '48px 32px', background: 'var(--pb-cream)', borderRadius: 4, border: '1px solid var(--pb-beige-dark)' }}>
					<div style={{ fontSize: 40, marginBottom: 16 }} dangerouslySetInnerHTML={{ __html: '&#9733;&#9733;&#9733;&#9733;&#9733;' }} />
					<h3 className="pb-h3" style={{ marginBottom: 12 }}>Be the first to share your story</h3>
					<p className="pb-body" style={{ marginBottom: 24 }}>
						Have you received a Pet Bunting product? We'd love to hear about your experience.
					</p>
					<a href="/contact" className="pb-btn pb-btn--primary">Share Your Experience</a>
				</div>
			</div>
		</section>
	);
}
