import React from 'react';
import SmartLink from '@/components/builder/SmartLink';
import { WishlistButton } from '@/components/builder/blocks/EcommerceWishlist.jsx';

const PRODUCTS = [
	{
		name: 'Gold Heart Tag',
		desc: 'Gold stainless steel, engraved both sides.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg',
		href: '/personalised-metal-pet-tags',
		price: null,
	},
	{
		name: 'Engraved Wooden Tag',
		desc: 'Natural timber, laser-engraved with a paw print.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7de22c0f6a861f458abadd1e5a4e8a43.jpg',
		href: '/engraved-wooden-pet-tags',
		price: null,
	},
	{
		name: 'Custom Photo Mug',
		desc: 'Your pet’s photo on premium ceramic.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg',
		href: '/custom-mug',
		price: 'From A$34.00',
	},
];

export default function BestSellers() {
	return (
		<section className="pb-section pb-section--ivory" id="best-sellers">
			<div className="pb-container">
				<div className="pb-section-head">
					<span className="pb-eyebrow">Made to Order</span>
					<h2 className="pb-h2">Personalised pieces, crafted for your pet</h2>
					<p className="pb-lead">
						Each Pet Bunting piece is made to order and personalised for your pet — explore a few of
						our signature tags, mugs and gifts.
					</p>
				</div>
				<div className="pb-bs-grid">
					{PRODUCTS.map((p) => (
						<SmartLink key={p.name} to={p.href} className="pb-bs-card">
							{/* <div className="pb-bs-card__media">
								<img src={p.img} alt={p.name} loading="lazy" />
							</div> */}
							<div className="pb-bs-card__media" style={{ position: 'relative' }}>
	<img src={p.img} alt={p.name} loading="lazy" />
	<WishlistButton
		product={{ id: p.name, title: p.name, image: p.img, href: p.href, price: p.price }}
	/>
</div>
							<div className="pb-bs-card__body">
								<h3 className="pb-bs-card__title">{p.name}</h3>
								<p className="pb-bs-card__desc">{p.desc}</p>
								<div className="pb-bs-card__foot">
									{p.price ? (
										<span className="pb-bs-card__price">{p.price}</span>
									) : (
										<span className="pb-bs-card__price pb-bs-card__price--muted">Made to order</span>
									)}
									<span className="pb-bs-card__link">Shop now →</span>
								</div>
							</div>
						</SmartLink>
					))}
				</div>
			</div>
		</section>
	);
}
