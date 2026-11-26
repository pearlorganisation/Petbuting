import React, { useMemo, useState } from 'react';
import { Stars, formatDate, getReviewPhotoUrl, REVIEW_CATEGORIES, SORT_OPTIONS, CATEGORY_LABELS } from './helpers';

function VerifiedBadge() {
	return (
		<span className="pb-rv-verified">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
				<path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
			</svg>
			Verified Purchase
		</span>
	);
}

function ReviewCard({ review }) {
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

			{photoUrl ? (
				<div className="pb-rv-card__photo">
					<img src={photoUrl} alt={`${name}'s pet`} loading="lazy" />
				</div>
			) : null}

			<div className="pb-rv-card__foot">
				<span className="pb-rv-card__product">
					<strong>{review.product_purchased}</strong>
					{review.category ? ` · ${CATEGORY_LABELS[review.category] || review.category}` : ''}
				</span>
				{review.verified_purchase ? <VerifiedBadge /> : null}
			</div>
		</article>
	);
}

export default function Section2({ reviews, loading, error }) {
	const [activeFilter, setActiveFilter] = useState('all');
	const [sort, setSort] = useState('recent');

	const visible = useMemo(() => {
		let list = reviews.slice();
		if (activeFilter !== 'all') {
			list = list.filter((r) => r.category === activeFilter);
		}
		if (sort === 'recent') {
			list.sort((a, b) => new Date(b.created) - new Date(a.created));
		} else if (sort === 'highest') {
			list.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
		} else if (sort === 'lowest') {
			list.sort((a, b) => (Number(a.rating) || 0) - (Number(b.rating) || 0));
		}
		return list;
	}, [reviews, activeFilter, sort]);

	return (
		<section className="pb-rv-section" id="reviews-list">
			<div className="pb-rv-container">
				<div className="pb-rv-toolbar">
					<div className="pb-rv-filters" role="tablist" aria-label="Filter reviews by category">
						{REVIEW_CATEGORIES.map((cat) => (
							<button
								key={cat.key}
								type="button"
								className={`pb-rv-filter${activeFilter === cat.key ? ' pb-rv-filter--active' : ''}`}
								onClick={() => setActiveFilter(cat.key)}
								role="tab"
								aria-selected={activeFilter === cat.key}
							>
								{cat.label}
							</button>
						))}
					</div>
					<div className="pb-rv-sort">
						<label htmlFor="pb-rv-sort">Sort by</label>
						<select
							id="pb-rv-sort"
							value={sort}
							onChange={(e) => setSort(e.target.value)}
						>
							{SORT_OPTIONS.map((opt) => (
								<option key={opt.key} value={opt.key}>
									{opt.label}
								</option>
							))}
						</select>
					</div>
				</div>

				{loading ? (
					<p style={{ textAlign: 'center', fontFamily: 'var(--rv-sans)', color: 'var(--rv-text-soft)' }}>
						Loading reviews…
					</p>
				) : error ? (
					<p style={{ textAlign: 'center', fontFamily: 'var(--rv-sans)', color: 'var(--rv-text-soft)' }}>
						We couldn’t load reviews right now. Please try again shortly.
					</p>
				) : visible.length === 0 ? (
					<div className="pb-rv-empty">
						<div className="pb-rv-empty__icon">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
								<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</div>
						<h3 className="pb-rv-empty__title">No reviews to show yet</h3>
						<p className="pb-rv-empty__text">
							{activeFilter !== 'all'
								? `There are no approved reviews in this category yet. Try another category, or be the first to share your experience.`
								: `We’re gathering genuine, verified reviews from our customers. Real stories from real pet families will appear here once approved. Be the first to share your Pet Bunting experience.`}
						</p>
						<a href="#write-review" className="pb-rv-btn pb-rv-btn--gold">
							Write a Review
						</a>
					</div>
				) : (
					<div className="pb-rv-grid">
						{visible.map((review) => (
							<ReviewCard key={review.id} review={review} />
						))}
					</div>
				)}
			</div>
		</section>
	);
}
