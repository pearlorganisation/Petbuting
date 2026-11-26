import React from 'react';
import { Stars, averageRating } from './helpers';

export default function Section1({ reviews, loading }) {
	const count = reviews.length;
	const avg = averageRating(reviews);
	const hasReviews = count > 0;

	return (
		<section className="pb-rv-hero" id="reviews-top">
			<span className="pb-rv-hero__eyebrow">Customer Reviews</span>
			<h1 className="pb-rv-hero__title">Loved by Pets. Trusted by Their People.</h1>
			<p className="pb-rv-hero__text">
				Discover what our customers and their furry companions love about Pet Bunting.
				Real experiences, personalised products and special memories.
			</p>

			{loading ? null : hasReviews ? (
				<div className="pb-rv-summary">
					<div className="pb-rv-summary__score">
						<span className="pb-rv-summary__avg">{avg.toFixed(1)}</span>
						<span className="pb-rv-summary__out">/ 5</span>
					</div>
					<Stars rating={avg} size="lg" />
					<span className="pb-rv-summary__count">
						Based on {count} {count === 1 ? 'review' : 'reviews'}
					</span>
				</div>
			) : (
				<div className="pb-rv-summary">
					<Stars rating={0} size="lg" />
					<span className="pb-rv-summary__count">
						No reviews yet — be the first to share your experience
					</span>
				</div>
			)}

			<div className="pb-rv-hero__cta">
				<a href="#write-review" className="pb-rv-btn pb-rv-btn--primary">
					Write a Review
				</a>
			</div>
		</section>
	);
}
