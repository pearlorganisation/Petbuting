import React from 'react';

const GIFTS = [
	{
		title: 'Luxury Gift Box',
		text: 'A beautifully presented box for that special pet lover.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png 1024w',
	},
	{
		title: 'Eco-Friendly Gift Wrap',
		text: 'Sustainable, elegant wrapping that cares for the planet.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/162580f7-2c97-49f7-aa29-dac3484f3441.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/162580f7-2c97-49f7-aa29-dac3484f3441.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/162580f7-2c97-49f7-aa29-dac3484f3441.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/162580f7-2c97-49f7-aa29-dac3484f3441.png 1024w',
	},
	{
		title: 'Personalised Message Card',
		text: 'Add a handwritten note to make it truly theirs.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/26ccfca1-2cd7-4509-804c-a6b0e2ecdadf.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/26ccfca1-2cd7-4509-804c-a6b0e2ecdadf.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/26ccfca1-2cd7-4509-804c-a6b0e2ecdadf.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/26ccfca1-2cd7-4509-804c-a6b0e2ecdadf.png 1024w',
	},
	{
		title: 'Pet Lover Gift Package',
		text: 'A curated set every pet parent will adore.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a298bef-7363-4e22-b8fa-c26f2c08d0f9.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a298bef-7363-4e22-b8fa-c26f2c08d0f9.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a298bef-7363-4e22-b8fa-c26f2c08d0f9.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/9a298bef-7363-4e22-b8fa-c26f2c08d0f9.png 1024w',
	},
	{
		title: 'Tag &amp; Matching Mug Bundle',
		text: 'A personalised tag and mug, perfectly paired.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/389a013c-6368-4091-9e11-39b321dc0812.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/389a013c-6368-4091-9e11-39b321dc0812.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/389a013c-6368-4091-9e11-39b321dc0812.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/389a013c-6368-4091-9e11-39b321dc0812.png 1024w',
	},
	{
		title: 'Christmas Gift Package',
		text: 'Festive packaging for a joyful season.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/d216fe1c-58a3-4876-b30b-d496b1165ffa.png',
		srcset: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/d216fe1c-58a3-4876-b30b-d496b1165ffa.png?width=375 375w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/d216fe1c-58a3-4876-b30b-d496b1165ffa.png?width=768 768w, https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/d216fe1c-58a3-4876-b30b-d496b1165ffa.png 1024w',
	},
];

export default function Section5() {
	return (
		<section className="pb-section pb-section--cream" id="gifts">
			<div className="pb-container">
				<div className="pb-section-head">
					<span className="pb-eyebrow">Gift Packages</span>
					<h2 className="pb-h2">Thoughtfully wrapped, beautifully personal</h2>
					<p className="pb-lead">
						Every gift can be presented in luxury packaging with a personal message.
						Choose gift wrapping at checkout and add your note — we handle the rest.
					</p>
				</div>
				<div className="pb-gift-grid">
					{GIFTS.map((g, i) => (
						<div key={g.title} className="pb-gift-card">
							<div className="pb-gift-card__media">
								<img src={g.img} srcSet={g.srcset} sizes="(min-width: 921px) 33vw, (min-width: 561px) 50vw, 100vw" alt={g.title.replace(/&amp;/g, '&')} loading="lazy" />
							</div>
							<div className="pb-gift-card__body">
								<h3 className="pb-gift-card__title" dangerouslySetInnerHTML={{ __html: g.title }} />
								<p className="pb-gift-card__text" dangerouslySetInnerHTML={{ __html: g.text }} />
							</div>
						</div>
					))}
				</div>
				<div style={{ textAlign: 'center', marginTop: 48 }}>
					<a href="/shop" className="pb-btn pb-btn--outline">Shop Gift Packages</a>
				</div>
			</div>
		</section>
	);
}
