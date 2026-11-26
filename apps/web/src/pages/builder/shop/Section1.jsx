import React from 'react';
import { Link } from 'react-router-dom';

const HERO_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a51a4452-ce4b-483a-90fb-953885ede490.png';
const HERO_IMG_SRCSET =
	'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a51a4452-ce4b-483a-90fb-953885ede490.png?width=375 375w, ' +
	'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a51a4452-ce4b-483a-90fb-953885ede490.png?width=768 768w, ' +
	'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a51a4452-ce4b-483a-90fb-953885ede490.png 1024w';

export default function Section1() {
	return (
		<section className="pb-shop-hero" id="shop-hero">
			<div className="pb-shop-hero__inner">
				<div className="pb-shop-hero__content">
					<span className="pb-eyebrow pb-eyebrow--burgundy">The Pet Bunting Collection</span>
					<h1 className="pb-shop-hero__title">
						Find Something Special <span className="pb-em">for Your Pet</span>
					</h1>
					<p className="pb-shop-hero__text">
						Discover personalised metal and wooden pet tags, custom photo mugs and thoughtful gifts,
						beautifully created for your furry family.
					</p>
					<div className="pb-btn-group">
						<Link to="#shop-all" className="pb-btn pb-btn--primary">Shop All Products</Link>
						<Link to="/custom-mug" className="pb-btn pb-btn--outline">Build a Custom Mug</Link>
					</div>
				</div>
				<div className="pb-shop-hero__media">
					<img
						src={HERO_IMG}
						srcSet={HERO_IMG_SRCSET}
						sizes="(min-width: 921px) 45vw, 100vw"
						alt="A dog and cat wearing personalised Pet Bunting name tags"
						loading="eager"
					/>
					<span className="pb-shop-hero__badge">Engraved with Love</span>
				</div>
			</div>
		</section>
	);
}
