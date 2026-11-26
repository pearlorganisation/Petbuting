import React from 'react';

const HERO_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/083c75fd-51fe-47c6-88fc-ab5866f0d2e2.png';

export default function Section1() {
	return (
		<section className="pb-ct-hero" id="contact-top">
			<div className="pb-ct-hero__content">
				<span className="pb-ct-eyebrow">Contact Pet Bunting</span>
				<h1 className="pb-ct-h1">We&rsquo;d Love to Hear From You</h1>
				<p className="pb-ct-lead">
					Whether you have a question about our personalised pet tags, custom gifts or an existing
					order, we&rsquo;re here to help. Get in touch and let us make something special for your
					furry friend.
				</p>
			</div>
			<div className="pb-ct-hero__media">
				<span className="pb-ct-hero__badge">Personalised Pet Boutique</span>
				<img
					src={HERO_IMG}
					alt="A golden retriever and two cats together, representing the Pet Bunting pet family"
					loading="eager"
				/>
			</div>
		</section>
	);
}
