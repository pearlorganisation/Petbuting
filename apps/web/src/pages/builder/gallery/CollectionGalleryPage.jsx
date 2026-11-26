import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import Footer from '@/pages/builder/shared/Footer';
import pb from '@/lib/pocketbaseClient';
import './gallery.css';

const GOOGLE_FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

export const GALLERY_COLLECTIONS = {
	'metal-tags': {
		slug: 'personalised-metal-pet-tags',
		title: 'Personalised Metal Pet Tags',
		eyebrow: 'The Pet Bunting Collection',
		description:
			'Gold & silver stainless steel tags, precision engraved with your pet\u2019s name. Browse the full collection below \u2014 tap any photograph to view it larger.',
	},
	'wooden-tags': {
		slug: 'engraved-wooden-pet-tags',
		title: 'Engraved Wooden Pet Tags',
		eyebrow: 'The Pet Bunting Collection',
		description:
			'Natural timber tags, lovingly laser-engraved with paw prints and names. Browse the full collection below \u2014 tap any photograph to view it larger.',
	},
	'photo-products': {
		slug: 'custom-photo-products',
		title: 'Customised Photo Products',
		eyebrow: 'The Pet Bunting Collection',
		description:
			'Your beloved pet\u2019s photograph, beautifully printed on premium keepsakes. Browse the full collection below \u2014 tap any photograph to view it larger.',
	},
};

export function getGalleryImageSrc(record) {
	if (record && record.image_file) {
		return pb.files.getUrl(record, record.image_file);
	}
	return record ? record.image_url || '' : '';
}

export default function CollectionGalleryPage({ collectionKey }) {
	const config = GALLERY_COLLECTIONS[collectionKey] || {};
	const [images, setImages] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [lightboxIndex, setLightboxIndex] = useState(null);

	useEffect(() => {
		let cancelled = false;
		setLoading(true);
		setError(null);
		(async () => {
			try {
				const records = await pb.collection('gallery_images').getFullList({
					filter: `collection_key = "${collectionKey}"`,
					sort: 'sort_order,created',
				});
				if (!cancelled) setImages(records);
			} catch (e) {
				if (!cancelled) setError(e);
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [collectionKey]);

	useEffect(() => {
		if (lightboxIndex === null) return undefined;
		const onKey = (e) => {
			if (e.key === 'Escape') setLightboxIndex(null);
			else if (e.key === 'ArrowRight')
				setLightboxIndex((i) => (i === null ? i : Math.min(i + 1, images.length - 1)));
			else if (e.key === 'ArrowLeft')
				setLightboxIndex((i) => (i === null ? i : Math.max(i - 1, 0)));
		};
		window.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [lightboxIndex, images.length]);

	const current = lightboxIndex !== null ? images[lightboxIndex] : null;

	return (
		<>
			<Helmet>
				<title>{config.title} | Pet Bunting</title>
				<meta name="description" content={config.description} />
			</Helmet>
			<Page pageId={config.slug} locale="system" googleFontsHref={GOOGLE_FONTS_HREF}>
				<Header />
				<div className="page__blocks">
					<section className="pb-gallery" aria-labelledby="gallery-heading">
						<div className="pb-gallery__inner">
							<a className="pb-gallery__back" href="/#collections">
								← All collections
							</a>
							<div className="pb-gallery__intro">
								<span className="pb-eyebrow">{config.eyebrow}</span>
								<h1 id="gallery-heading">{config.title}</h1>
								<p>{config.description}</p>
							</div>

							{loading ? (
								<div className="pb-gallery__status">
									<p>Loading photographs…</p>
								</div>
							) : error ? (
								<div className="pb-gallery__status">
									<p>We couldn’t load the gallery right now. Please try again shortly.</p>
								</div>
							) : images.length === 0 ? (
								<div className="pb-gallery__status pb-gallery__empty">
									<p>Photographs for this collection are being prepared.</p>
									<p className="pb-gallery__empty-hint">
										Please check back soon, or{' '}
										<a href="/contact">enquire about designs</a>.
									</p>
								</div>
							) : (
								<div className="pb-gallery__grid">
									{images.map((img, idx) => (
										<div className="pb-gallery__item" key={img.id}>
											<button
												type="button"
												className="pb-gallery__media-btn"
												onClick={() => setLightboxIndex(idx)}
												aria-label={img.title ? `View ${img.title} larger` : 'View photograph larger'}
											>
												<div className="pb-gallery__media">
													<img
														src={getGalleryImageSrc(img)}
														alt={img.alt_text || img.title || ''}
														loading="lazy"
													/>
												</div>
												{img.title ? (
													<span className="pb-gallery__caption">{img.title}</span>
												) : null}
											</button>
											{collectionKey === 'wooden-tags' ? (
												<Link
													to={`/order/wooden-tag?design=${encodeURIComponent(img.id)}`}
													className="pb-gallery__personalise"
												>
													Personalise this design →
												</Link>
											) : null}
										</div>
									))}
								</div>
							)}

							<div className="pb-gallery__actions">
								<p>
									{collectionKey === 'wooden-tags'
										? 'Found a design you love? Personalise your wooden tag with your pet\u2019s name and engraving details, or browse the full shop.'
										: 'Interested in a personalised piece? Get in touch to enquire about designs and availability.'}
								</p>
								<div className="pb-gallery__actions-btns">
									{collectionKey === 'wooden-tags' ? (
										<Link to="/order/wooden-tag" className="pb-btn pb-btn--primary">
											Personalise &amp; Order
										</Link>
									) : (
										<a href="/contact" className="pb-btn pb-btn--primary">
											Enquire now
										</a>
									)}
									<a href="/shop" className="pb-btn pb-btn--outline">
										Browse the shop
									</a>
								</div>
							</div>
						</div>
					</section>
					<Footer />
				</div>
			</Page>

			{current ? (
				<div
					className="pb-lightbox"
					role="dialog"
					aria-modal="true"
					onClick={() => setLightboxIndex(null)}
				>
					<button
						type="button"
						className="pb-lightbox__close"
						aria-label="Close"
						onClick={() => setLightboxIndex(null)}
					>
						×
					</button>
					{lightboxIndex > 0 ? (
						<button
							type="button"
							className="pb-lightbox__nav pb-lightbox__nav--prev"
							aria-label="Previous"
							onClick={(e) => {
								e.stopPropagation();
								setLightboxIndex(lightboxIndex - 1);
							}}
						>
							‹
						</button>
					) : null}
					<figure
						className="pb-lightbox__figure"
						onClick={(e) => e.stopPropagation()}
					>
						<img
							src={getGalleryImageSrc(current)}
							alt={current.alt_text || current.title || ''}
						/>
						{current.title ? <figcaption>{current.title}</figcaption> : null}
					</figure>
					{lightboxIndex < images.length - 1 ? (
						<button
							type="button"
							className="pb-lightbox__nav pb-lightbox__nav--next"
							aria-label="Next"
							onClick={(e) => {
								e.stopPropagation();
								setLightboxIndex(lightboxIndex + 1);
							}}
						>
							›
						</button>
					) : null}
				</div>
			) : null}
		</>
	);
}
