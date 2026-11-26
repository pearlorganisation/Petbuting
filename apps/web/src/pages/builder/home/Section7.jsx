import React from 'react';

const XMAS_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png';
const XMAS_SRCSET = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png 1024w';

const XMAS_ITEMS = [
	{ icon: '☕', title: 'Christmas Pet Mugs', text: 'Festive personalised mugs with your pet\'s photo.' },
	{ icon: '🏷', title: 'Christmas Pet Tags', text: 'Engraved tags with a touch of holiday cheer.' },
	{ icon: '🎁', title: 'Christmas Gift Boxes', text: 'Luxury festive packaging for every gift.' },
	{ icon: '✨', title: 'Personalised Keepsakes', text: 'Treasured ornaments and memorial pieces.' },
	{ icon: '🎨', title: 'Custom Portrait Gifts', text: 'Illustrated pet portraits, Christmas-themed.' },
	{ icon: '👫', title: 'Matching Mugs', text: 'Pet and owner sets for cozy festive mornings.' },
];

export default function Section7() {
	return (
		<section className="pb-section pb-section--burgundy" id="christmas">
			<div className="pb-container">
				<div className="pb-christmas-hero">
					<div className="pb-christmas-hero__banner">
						<img src={XMAS_IMG} srcSet={XMAS_SRCSET} sizes="(min-width: 921px) 720px, calc(100vw - 40px)" alt="A gift box with a burgundy ribbon and pet-themed keepsakes" loading="lazy" />
					</div>
					<span className="pb-eyebrow pb-eyebrow--cream">Christmas Collection</span>
					<h2 className="pb-h2 pb-h2--cream">Make This Christmas Extra Special for Your Furry Family.</h2>
					<p className="pb-lead pb-lead--cream">
						Champagne beige, deep burgundy and muted gold. Elegant ribbons, subtle festive decorations and
						beautifully packaged personalised gifts — crafted to make this season unforgettable.
					</p>
				</div>
				<div className="pb-christmas-grid">
					{XMAS_ITEMS.map((x) => (
						<div key={x.title} className="pb-christmas-card">
							<div className="pb-christmas-card__icon">{x.icon}</div>
							<h3 className="pb-christmas-card__title">{x.title}</h3>
							<p className="pb-christmas-card__text">{x.text}</p>
						</div>
					))}
				</div>
				<div style={{ textAlign: 'center', marginTop: 48 }}>
					<a href="/shop" className="pb-btn pb-btn--gold">Shop Christmas Collection</a>
				</div>
			</div>
		</section>
	);
}
