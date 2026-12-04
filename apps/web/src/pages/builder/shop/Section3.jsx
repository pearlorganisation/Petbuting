// import React from 'react';
// import SmartLink from '@/components/builder/SmartLink';

// const PRODUCTS = [
// 	{
// 		title: 'Custom Metal Pet Name Tag',
// 		price: 'A$35.00',
// 		desc: 'Personalised metal name tags for pets. Premium, stylish and durable design.',
// 		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg',
// 		href: '/order/metal-tag',
// 		cta: 'Personalise & Order',
// 	},
// 	{
// 		title: 'Custom Wooden Pet Name Tag',
// 		price: 'A$25.00',
// 		desc: 'Personalised wooden name tags. Natural, elegant and unique appearance.',
// 		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a44e82ce5ef09a930a58d75f960cff36.jpg',
// 		href: '/order/wooden-tag',
// 		cta: 'Personalise & Order',
// 	},
// 	{
// 		title: 'Custom Pet Mug',
// 		price: 'A$34.00',
// 		desc: 'Premium white ceramic mug featuring your pet’s photograph. Personalise and order your own.',
// 		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg',
// 		href: '/custom-mug',
// 		cta: 'View Product',
// 	},
// 	{
// 		title: 'Pet Lover Gift Pack',
// 		price: 'A$70.00',
// 		desc: 'A thoughtfully curated gift pack for pet lovers, beautifully presented.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png',
// 		href: '/order/gift-pack',
// 		cta: 'Personalise & Order',
// 	},
// 	{
// 		title: 'Personalised Message Card',
// 		price: 'A$25.00',
// 		desc: 'Custom message cards for gifts and special occasions.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png 1024w',
// 		href: '/order/message-card',
// 		cta: 'Personalise & Order',
// 	},
// 	{
// 		title: 'Luxury Gift Box',
// 		price: 'A$150.00',
// 		desc: 'Premium gift box with elegant presentation. Perfect for special occasions and luxury gifting.',
// 		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png',
// 		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png 1024w',
// 		href: '/order/luxury-gift-box',
// 		cta: 'Personalise & Order',
// 	},
// ];

// export default function Section3() {
// 	return (
// 		<section className="pb-shop-products" id="shop-all">
// 			<div className="pb-shop-products__head">
// 				<span className="pb-eyebrow">The Collection</span>
// 				<h2 className="pb-h2">Shop All Products</h2>
// 				<p className="pb-lead">
// 					Every Pet Bunting piece is made to order and personalised for your pet. Explore our full range of
// 					personalised name tags, custom mugs and thoughtfully curated gift collections.
// 				</p>
// 			</div>
// 			<div className="pb-shop-grid">
// 				{PRODUCTS.map((p) => (
// 					<div className="pb-shop-card" key={p.title}>
// 						<div className="pb-shop-card__media">
// 							<img
// 								src={p.img}
// 								srcSet={p.srcset}
// 								sizes="(min-width: 921px) 33vw, (min-width: 561px) 50vw, 100vw"
// 								alt={p.title}
// 								loading="lazy"
// 							/>
// 						</div>
// 						<div className="pb-shop-card__body">
// 							<h3 className="pb-shop-card__title">{p.title}</h3>
// 							<p className="pb-shop-card__price">{p.price}</p>
// 							<p className="pb-shop-card__desc">{p.desc}</p>
// 							<SmartLink to={p.href} className="pb-btn pb-btn--primary pb-btn--sm pb-shop-card__btn">
// 								{p.cta}
// 							</SmartLink>
// 						</div>
// 					</div>
// 				))}
// 			</div>
// 		</section>
// 	);
// }



import React from 'react';
import SmartLink from '@/components/builder/SmartLink';
import { WishlistButton } from '@/components/builder/blocks/EcommerceWishlist.jsx';
import { withIntent } from '@/components/builder/useOrderIntent';

const PRODUCTS = [
	{
		title: 'Custom Metal Pet Name Tag',
		price: 'A$35.00',
		desc: 'Personalised metal name tags for pets. Premium, stylish and durable design.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg',
		href: '/order/metal-tag',
		cta: 'Personalise & Order',
	},
	{
		title: 'Custom Wooden Pet Name Tag',
		price: 'A$25.00',
		desc: 'Personalised wooden name tags. Natural, elegant and unique appearance.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a44e82ce5ef09a930a58d75f960cff36.jpg',
		href: '/order/wooden-tag',
		cta: 'Personalise & Order',
	},
	{
		title: 'Custom Pet Mug',
		price: 'A$34.00',
		desc: 'Premium white ceramic mug featuring your pet’s photograph. Personalise and order your own.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3e2b897b7349a83dd13713cb939c8d47.jpg',
		href: '/custom-mug',
		cta: 'View Product',
	},
	{
		title: 'Pet Lover Gift Pack',
		price: 'A$70.00',
		desc: 'A thoughtfully curated gift pack for pet lovers, beautifully presented.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png',
		href: '/order/gift-pack',
		cta: 'Personalise & Order',
	},
	{
		title: 'Personalised Message Card',
		price: 'A$25.00',
		desc: 'Custom message cards for gifts and special occasions.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png 1024w',
		href: '/order/message-card',
		cta: 'Personalise & Order',
	},
	{
		title: 'Luxury Gift Box',
		price: 'A$150.00',
		desc: 'Premium gift box with elegant presentation. Perfect for special occasions and luxury gifting.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png 1024w',
		href: '/order/luxury-gift-box',
		cta: 'Personalise & Order',
	},
];

export default function Section3() {
	return (
		<section className="pb-shop-products" id="shop-all">
			<div className="pb-shop-products__head">
				<span className="pb-eyebrow">The Collection</span>
				<h2 className="pb-h2">Shop All Products</h2>
				<p className="pb-lead">
					Every Pet Bunting piece is made to order and personalised for your pet. Explore our full range of
					personalised name tags, custom mugs and thoughtfully curated gift collections.
				</p>
			</div>
			<div className="pb-shop-grid">
				{PRODUCTS.map((p) => (
					<div className="pb-shop-card" key={p.title}>
						<div className="pb-shop-card__media">
							<WishlistButton
								product={{ id: p.href, title: p.title, image: p.img, href: p.href, price: p.price }}
							/>
							<img
								src={p.img}
								srcSet={p.srcset}
								sizes="(min-width: 921px) 33vw, (min-width: 561px) 50vw, 100vw"
								alt={p.title}
								loading="lazy"
							/>
						</div>
						<div className="pb-shop-card__body">
							<h3 className="pb-shop-card__title">{p.title}</h3>
							<p className="pb-shop-card__price">{p.price}</p>
							<p className="pb-shop-card__desc">{p.desc}</p>
							<div className="pb-shop-card__actions">
								<SmartLink
									to={withIntent(p.href, 'cart')}
									className="pb-btn pb-btn--outline pb-btn--sm pb-shop-card__btn"
								>
									Add to Cart
								</SmartLink>
								<SmartLink to={p.href} className="pb-btn pb-btn--primary pb-btn--sm pb-shop-card__btn">
									{p.cta}
								</SmartLink>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
