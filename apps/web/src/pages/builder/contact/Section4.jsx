import React from 'react';

const PRODUCTS = [
	{
		title: 'Personalised Metal Name Tags',
		text: 'Premium gold and silver stainless-steel pet tags, precision engraved with your pet\u2019s name. Available in heart, bone, paw, circle, oval and star shapes with elegant finishing.',
		img: 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/d098b7de683e79e3c44afe487f174832.jpg',
		alt: 'Personalised silver pet tags in bone, circle and rounded rectangle shapes',
	},
	{
		title: 'Engraved Wooden Name Tags',
		text: 'Beautifully finished wooden pet name tags with natural timber textures. Laser-engraved with paw prints and names for a unique, natural appearance your pet will wear with pride.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/95b0c5b4-0c61-4160-996a-17cb9d76f57e.png',
		alt: 'Natural timber pet tag laser-engraved with paw prints and a name',
	},
	{
		title: 'Custom Printed Mugs',
		text: 'Premium white ceramic mugs featuring your pet\u2019s photograph with professional sublimation printing. A personalised keepsake gift for pet lovers, made to treasure.',
		img: 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/3677cab0-9fba-4635-af1a-fba14e4cd281.png',
		alt: 'Custom pet photo printed on a premium white ceramic mug',
	},
];

export default function Section4() {
	return (
		<section className="pb-ct-section pb-ct-section--soft" id="custom-enquiries">
			<div className="pb-ct-container">
				<div className="pb-ct-section-head">
					<span className="pb-ct-eyebrow">Custom Product Enquiries</span>
					<h2 className="pb-ct-h2">Something Special in Mind?</h2>
					<p className="pb-ct-lead pb-ct-lead--center">
						Every pet is unique, and so are our personalised products. Whether you want a special name
						tag, a custom mug or a thoughtful gift, we&rsquo;d love to hear your ideas.
					</p>
				</div>
				<div className="pb-ct-product-grid">
					{PRODUCTS.map((p) => (
						<div key={p.title} className="pb-ct-product-card">
							<div className="pb-ct-product-card__media">
								<img src={p.img} alt={p.alt} loading="lazy" />
							</div>
							<div className="pb-ct-product-card__body">
								<h3 className="pb-ct-product-card__title">{p.title}</h3>
								<p className="pb-ct-product-card__text">{p.text}</p>
								<a href="#contact-form" className="pb-ct-btn pb-ct-btn--gold pb-ct-btn--sm pb-ct-product-card__action">
									Enquire Now
								</a>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
