import React from 'react';
import { Link } from 'react-router-dom';

// Authentic Pet Bunting product photography — cycled in the hero showcase.
const SHOWCASE = [
	{
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg',
		caption: 'Gold Heart Tag',
	},
	{
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg',
		caption: 'Custom Photo Mug',
	},
	{
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7de22c0f6a861f458abadd1e5a4e8a43.jpg',
		caption: 'Engraved Wooden Tag',
	},
	{
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a44e82ce5ef09a930a58d75f960cff36.jpg',
		caption: 'Laser-Engraved Timber',
	},
];

const TRUST = [
	{ label: 'Crafted with love in Australia' },
	{ label: 'Personalised & engraved to order' },
	{ label: 'Tags, mugs & gifts made to order' },
];

export default function Section1() {
	return (
		<section className="pb-hero" id="hero">
			<div className="pb-hero__inner">
				<div className="pb-hero__content">
					<span className="pb-eyebrow pb-eyebrow--burgundy">Personalised Pet Boutique · Australia</span>
					<h1 className="pb-hero__title">
						Personalised pet tags, mugs & gifts — <span className="pb-em">crafted with love.</span>
					</h1>
					<p className="pb-hero__text">
						Beautifully engraved metal and wooden pet tags, custom photo mugs and thoughtfully wrapped
						gift packages — each piece made to celebrate the pet you love.
					</p>
					<div className="pb-btn-group">
						<Link to="/shop" className="pb-btn pb-btn--primary">Shop Collection</Link>
						<Link to="/custom-mug" className="pb-btn pb-btn--outline">Customise Your Gift</Link>
					</div>
					<ul className="pb-hero__trust">
						{TRUST.map((t) => (
							<li key={t.label}>
								<span className="pb-hero__trust-dot" aria-hidden="true">✓</span>
								{t.label}
							</li>
						))}
					</ul>
				</div>
				<div className="pb-hero__media pb-showcase" aria-label="Pet Bunting product showcase">
					<span className="pb-hero__badge">Engraved with Love</span>
					<div className="pb-showcase__slides">
						{SHOWCASE.map((s, i) => (
							<img
								key={s.caption}
								src={s.img}
								alt={s.caption}
								className="pb-showcase__slide"
								style={{ animationDelay: `${(i * 3.6).toFixed(2)}s` }}
								loading={i === 0 ? 'eager' : 'lazy'}
							/>
						))}
					</div>
					<div className="pb-showcase__captions" aria-hidden="true">
						{SHOWCASE.map((s, i) => (
							<span
								key={s.caption}
								className="pb-showcase__caption"
								style={{ animationDelay: `${(i * 3.6).toFixed(2)}s` }}
							>
								{s.caption}
							</span>
						))}
					</div>
					<div className="pb-showcase__dots" aria-hidden="true">
						{SHOWCASE.map((s, i) => (
							<span
								key={s.caption}
								className="pb-showcase__dot"
								style={{ animationDelay: `${(i * 3.6).toFixed(2)}s` }}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
