import React from 'react';
import { Link } from 'react-router-dom';

const MUG_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3677cab0-9fba-4635-af1a-fba14e4cd281.png';
const MUG_SRCSET = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3677cab0-9fba-4635-af1a-fba14e4cd281.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3677cab0-9fba-4635-af1a-fba14e4cd281.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3677cab0-9fba-4635-af1a-fba14e4cd281.png 896w';

const STEPS = [
	{ n: '1', title: 'Choose your mug', text: 'Select from our premium ceramic range.' },
	{ n: '2', title: 'Upload a photo', text: 'Share your pet\'s photograph with us.' },
	{ n: '3', title: 'Enter their name', text: 'Add your pet\'s name to the design.' },
	{ n: '4', title: 'Select the design', text: 'Pick a style, portrait or festive theme.' },
	{ n: '5', title: 'Place your order', text: 'We craft and ship with care.' },
];

export default function Section4() {
	return (
		<section className="pb-section pb-section--beige" id="pet-mugs">
			<div className="pb-container">
				<div className="pb-split">
					<div className="pb-split__media">
						<img src={MUG_IMG} srcSet={MUG_SRCSET} sizes="(min-width: 921px) 50vw, 100vw" alt="Custom pet photo mug with personalised name" loading="lazy" />
					</div>
					<div className="pb-split__content">
						<span className="pb-eyebrow">Personalised Pet Mugs</span>
						<h2 className="pb-h2">Your pet, on a mug you'll <span className="pb-em">treasure</span></h2>
						<p className="pb-lead">
							From a single beloved photograph to a full custom portrait, our mugs turn everyday moments
							into keepsakes. Choose from photo prints, illustrated portraits, matching sets, multi-pet
							designs and special memorial mugs.
						</p>
						<ul className="pb-feature-list">
							<li><span className="pb-feature-list__icon">✦</span> Customer-uploaded pet photograph, beautifully printed.</li>
							<li><span className="pb-feature-list__icon">✦</span> Pet name printed alongside the photograph.</li>
							<li><span className="pb-feature-list__icon">✦</span> Custom illustrated pet portraits &amp; Christmas themes.</li>
							<li><span className="pb-feature-list__icon">✦</span> Matching mugs, multi-pet designs &amp; memorial keepsakes.</li>
						</ul>
						<Link to="/custom-mug" className="pb-btn pb-btn--primary">Start Your Custom Mug</Link>
					</div>
				</div>

				<div className="pb-steps">
					{STEPS.map((s) => (
						<div key={s.n} className="pb-step">
							<div className="pb-step__num">{s.n}</div>
							<div className="pb-step__title">{s.title}</div>
							<div className="pb-step__text">{s.text}</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
