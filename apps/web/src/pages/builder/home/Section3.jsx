import React from 'react';

const TAG_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4ef033c7-c498-482a-93c9-a14ebde5f132.png';
const TAG_SRCSET = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4ef033c7-c498-482a-93c9-a14ebde5f132.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4ef033c7-c498-482a-93c9-a14ebde5f132.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4ef033c7-c498-482a-93c9-a14ebde5f132.png 896w';

const SHAPES = ['Heart', 'Bone', 'Paw', 'Circle', 'Oval', 'Star', 'Hexagon'];

export default function Section3() {
	return (
		<section className="pb-section pb-section--ivory" id="pet-tags">
			<div className="pb-container">
				{/* Double-sided feature */}
				<div className="pb-split pb-split--reverse">
					<div className="pb-split__media">
						<img src={TAG_IMG} srcSet={TAG_SRCSET} sizes="(min-width: 921px) 50vw, 100vw" alt="Double-sided pet ID tag showing front and reverse engraving" loading="lazy" />
					</div>
					<div className="pb-split__content">
						<span className="pb-eyebrow pb-eyebrow--burgundy">Double-Sided Pet Safety Tag</span>
						<h2 className="pb-h2">Two sides. One purpose — <span className="pb-em">bringing them home.</span></h2>
						<p className="pb-lead">
							Our double-sided tags are designed so that if your pet ever wanders, the person who finds them
							can reach you quickly. The front celebrates who they are; the reverse holds the details that bring them home.
						</p>
						<div className="pb-tag-sides">
							<div className="pb-tag-side">
								<div className="pb-tag-side__label">Front</div>
								<div className="pb-tag-side__title">Their Identity</div>
								<p className="pb-tag-side__text">Pet name &amp; decorative paw print or personalised design.</p>
							</div>
							<div className="pb-tag-side">
								<div className="pb-tag-side__label">Reverse</div>
								<div className="pb-tag-side__title">Your Contact</div>
								<p className="pb-tag-side__text">Owner's phone number, emergency contact &amp; optional extra details.</p>
							</div>
						</div>
						<ul className="pb-feature-list">
							<li><span className="pb-feature-list__icon">✓</span> Helps anyone contact you the moment your pet is found.</li>
							<li><span className="pb-feature-list__icon">✓</span> Engraved details that never fade or rub off.</li>
							<li><span className="pb-feature-list__icon">✓</span> Optional secondary contact for added peace of mind.</li>
						</ul>
						<a href="/contact" className="pb-btn pb-btn--gold">Enquire About Double-Sided Tags</a>
					</div>
				</div>
			</div>
		</section>
	);
}
