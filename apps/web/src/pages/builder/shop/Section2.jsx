import React from 'react';
import SmartLink from '@/components/builder/SmartLink';

const CATEGORIES = [
	{
		title: 'Metal Name Tags',
		desc: 'Gold & silver stainless-steel personalised pet tags, precision engraved.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg',
		href: '/personalised-metal-pet-tags',
		cta: 'Shop Metal Tags',
		shapes: ['Heart', 'Bone', 'Paw', 'Circle', 'Oval', 'Star'],
	},
	{
		title: 'Wooden Name Tags',
		desc: 'Natural timber tags, lovingly laser-engraved with paw prints and names.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a44e82ce5ef09a930a58d75f960cff36.jpg',
		href: '/engraved-wooden-pet-tags',
		cta: 'Shop Wooden Tags',
	},
	{
		title: 'Custom Photo Mugs',
		desc: 'Premium white ceramic mugs featuring your pet’s photograph.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg',
		href: '/custom-mug',
		cta: 'Shop Custom Mugs',
	},
	{
		title: 'Personalised Gifts',
		desc: 'Beautifully presented gift packages containing real Pet Bunting products.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png',
		href: '/#gifts',
		cta: 'Shop Gifts',
	},
];

export default function Section2() {
	return (
		<section className="pb-section pb-section--cream" id="shop-categories">
			<div className="pb-container">
				<div className="pb-section-head">
					<span className="pb-eyebrow">Shop by Category</span>
					<h2 className="pb-h2">Four signature collections, crafted with love</h2>
					<p className="pb-lead">
						From engraved identification tags to custom photo mugs and beautifully wrapped gifts —
						each collection is made to order and crafted to last.
					</p>
				</div>
				<div className="pb-shop-cats">
					{CATEGORIES.map((c) => (
						<SmartLink key={c.title} to={c.href} className="pb-shop-cat">
							<div className="pb-shop-cat__media">
								<img src={c.img} alt={c.title} loading="lazy" />
								<span className="pb-shop-cat__cta">{c.cta}</span>
							</div>
							<div className="pb-shop-cat__body">
								<h3 className="pb-shop-cat__title">{c.title}</h3>
								<p className="pb-shop-cat__desc">{c.desc}</p>
								{c.shapes ? (
									<ul className="pb-shop-cat__shapes" aria-label="Available shapes">
										{c.shapes.map((s) => (
											<li key={s}>{s}</li>
										))}
									</ul>
								) : null}
							</div>
						</SmartLink>
					))}
				</div>
			</div>
		</section>
	);
}
