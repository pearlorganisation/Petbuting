import React from 'react';

const STORY_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/5324788a-c699-49a9-baa6-11db6c8cbb55.png';

export default function Section6() {
	return (
		<section className="pb-section pb-section--champagne" id="our-story">
			<div className="pb-container">
				<div className="pb-story">
					<div className="pb-story__media">
						<img src={STORY_IMG} alt="Two cats resting by a sunny window — Tuluo and Panther" loading="lazy" />
					</div>
					<div className="pb-story__content">
						<span className="pb-eyebrow">Our Personal Story</span>
						<h2 className="pb-h2">Two Foster Cats. One Big Idea. <span className="pb-em">A Family Complete.</span></h2>
						<p className="pb-story__text">
							Pet Bunting began with something much more personal than a business idea. It began with two
							special foster cats, Tuluo and Panther, who came into our lives and made our family feel complete.
						</p>
						<p className="pb-story__text">
							As we raised them, we experienced the joy, companionship and unconditional love that pets bring
							into a home. My husband and I realised that pets are not just animals we care for. They are
							family members, companions and treasured parts of our everyday lives.
						</p>
						<p className="pb-story__text">
							We wanted to create something that celebrates that special connection — personalised pet
							identification tags that help keep pets safe, beautiful keepsakes and custom mugs that preserve
							precious memories. That is how Pet Bunting was born.
						</p>
						<p className="pb-story__text">
							Every product we create is inspired by the love we have for Tuluo and Panther and the belief
							that every pet deserves something special.
						</p>
						<div className="pb-story__names">
							<div className="pb-story__name">Tuluo<span>Our gentle soul</span></div>
							<div className="pb-story__name">Panther<span>Our playful spirit</span></div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
