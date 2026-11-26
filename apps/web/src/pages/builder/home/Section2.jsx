import React from 'react';
import SmartLink from '@/components/builder/SmartLink';

const CATEGORIES = [
	{
		title: 'Personalised Metal Tags',
		short: 'Metal Pet Tags',
		desc: 'Gold & silver stainless steel tags, precision engraved with your pet’s name.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg',
		href: '/personalised-metal-pet-tags',
		cta: 'Shop Metal Tags',
	},
	{
		title: 'Engraved Wooden Tags',
		short: 'Wooden Pet Tags',
		desc: 'Natural timber tags, lovingly laser-engraved with paw prints and names.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a44e82ce5ef09a930a58d75f960cff36.jpg',
		href: '/engraved-wooden-pet-tags',
		cta: 'Shop Wooden Tags',
	},
	{
		title: 'Custom Photo Mugs',
		short: 'Custom Pet Mugs',
		desc: 'Your pet’s photograph, beautifully printed on premium ceramic.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg',
		href: '/custom-mug',
		cta: 'Build Your Mug',
	},
	{
		title: 'Personalised Gift Packages',
		short: 'Gift Packages',
		desc: 'Thoughtfully curated gift sets, wrapped in luxury with a personal note.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png',
		href: '/#gifts',
		cta: 'Shop Gifts',
	},
];

export default function Section2() {
	return (
		<section className="pb-section pb-section--cream" id="collections">
			<div className="pb-container">
				<div className="pb-section-head">
					<span className="pb-eyebrow">Shop by Category</span>
					<h2 className="pb-h2">Find something personal for every pet</h2>
					<p className="pb-lead">
						From engraved identification tags to custom photo mugs and beautifully wrapped gifts —
						explore our four signature collections, each crafted to celebrate the bond you share.
					</p>
				</div>
				<div className="pb-cat-grid">
					{CATEGORIES.map((c) => (
						<SmartLink key={c.title} to={c.href} className="pb-cat-card">
							<div className="pb-cat-card__media">
								<img src={c.img} alt={c.title} loading="lazy" />
								<span className="pb-cat-card__cta">{c.cta}</span>
							</div>
							<div className="pb-cat-card__body">
								<h3 className="pb-cat-card__title">{c.short}</h3>
								<p className="pb-cat-card__desc">{c.desc}</p>
							</div>
						</SmartLink>
					))}
				</div>
			</div>
		</section>
	);
}
