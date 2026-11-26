import React, { useEffect, useState } from 'react';
import pb from '@/lib/pocketbaseClient';
import { Stars, formatDate, getReviewPhotoUrl, CATEGORY_LABELS } from '@/pages/builder/reviews/helpers';

function HomeReviewCard({ review }) {
	const name = review.customer_name || 'Customer';
	const initial = name.trim().charAt(0).toUpperCase();
	const photoUrl = getReviewPhotoUrl(review);

	return (
		<article className="pb-rv-card">
			<div className="pb-rv-card__head">
				<div className="pb-rv-card__avatar">
					{photoUrl ? (
						<img src={photoUrl} alt={`${name}'s pet`} loading="lazy" />
					) : (
						<span className="pb-rv-card__avatar-initial">{initial}</span>
					)}
				</div>
				<div className="pb-rv-card__who">
					<span className="pb-rv-card__name">{name}</span>
					<span className="pb-rv-card__date">{formatDate(review.created)}</span>
				</div>
			</div>
			<Stars rating={review.rating} />
			<h3 className="pb-rv-card__title">{review.review_title}</h3>
			<p className="pb-rv-card__body">{review.review_body}</p>
			<div className="pb-rv-card__foot">
				<span className="pb-rv-card__product">
					<strong>{review.product_purchased}</strong>
					{review.category ? ` · ${CATEGORY_LABELS[review.category] || review.category}` : ''}
				</span>
				{review.verified_purchase ? (
					<span className="pb-rv-verified">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
							<path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
						Verified Purchase
					</span>
				) : null}
			</div>
		</article>
	);
}

export default function Section10() {
	const [reviews, setReviews] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const records = await pb.collection('reviews').getFullList({
					sort: '-created',
				});
				if (!cancelled) setReviews(records.slice(0, 3));
			} catch (_) {
				// reviews unavailable — show empty state
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	const hasReviews = reviews.length > 0;

	return (
		<section className="pb-rv-home pb-rv-section" id="reviews">
			<div className="pb-rv-container">
				<div className="pb-rv-home__head">
					<span className="pb-rv-home__eyebrow">Customer Reviews</span>
					<h2 className="pb-rv-home__title">Real Pets. Real Love. Real Reviews.</h2>
					<p className="pb-rv-home__text">
						Genuine, verified experiences from Pet Bunting customers and their furry companions.
						Real stories from real pet families.
					</p>
				</div>

				{loading ? null : hasReviews ? (
					<div className="pb-rv-grid">
						{reviews.map((review) => (
							<HomeReviewCard key={review.id} review={review} />
						))}
					</div>
				) : (
					<div className="pb-rv-empty">
						<div className="pb-rv-empty__icon">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
								<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</div>
						<h3 className="pb-rv-empty__title">Be the first to share your story</h3>
						<p className="pb-rv-empty__text">
							We’re gathering genuine, verified reviews from our customers. Real stories from real
							pet families will appear here once approved. Share your Pet Bunting experience today.
						</p>
					</div>
				)}

				<div className="pb-rv-home__actions">
					<a href="/reviews" className="pb-rv-btn pb-rv-btn--gold">View All Customer Reviews</a>
				</div>
			</div>

			<div className="pb-cta-band" style={{ marginTop: 72 }}>
				<h2 className="pb-h2 pb-h2--cream" style={{ color: 'var(--rv-text)' }}>Ready to make it personal?</h2>
				<p className="pb-lead" style={{ marginBottom: 32 }}>
					Explore our personalised pet tags, custom photo mugs and beautifully wrapped gift packages —
					crafted with love in Australia.
				</p>
				<div className="pb-btn-group" style={{ justifyContent: 'center' }}>
					<a href="/shop" className="pb-btn pb-btn--gold">Shop the Collection</a>
					<a href="/contact" className="pb-btn pb-btn--outline">Contact Us</a>
				</div>
			</div>
		</section>
	);
}
