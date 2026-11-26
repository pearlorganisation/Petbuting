import React from 'react';
import pb from '@/lib/pocketbaseClient';

export const REVIEW_CATEGORIES = [
	{ key: 'all', label: 'All Reviews' },
	{ key: 'metal-tags', label: 'Metal Name Tags' },
	{ key: 'wooden-tags', label: 'Wooden Name Tags' },
	{ key: 'custom-mugs', label: 'Custom Printed Mugs' },
	{ key: 'pet-accessories', label: 'Pet Accessories' },
	{ key: 'gifts', label: 'Gifts' },
];

export const CATEGORY_LABELS = REVIEW_CATEGORIES.reduce((acc, c) => {
	acc[c.key] = c.label;
	return acc;
}, {});

export const SORT_OPTIONS = [
	{ key: 'recent', label: 'Most Recent' },
	{ key: 'highest', label: 'Highest Rated' },
	{ key: 'lowest', label: 'Lowest Rated' },
];

function StarIcon({ filled = true }) {
	return (
		<svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
			<path d="M12 2.5l2.95 5.98 6.6.96-4.77 4.65 1.13 6.57L12 17.55l-5.91 3.11 1.13-6.57L2.45 9.44l6.6-.96L12 2.5z" />
		</svg>
	);
}

export function Stars({ rating = 0, size = '' }) {
	const r = Math.round(rating);
	return (
		<span className={`pb-rv-stars${size ? ` pb-rv-stars--${size}` : ''}`} aria-label={`${r} out of 5 stars`}>
			{[1, 2, 3, 4, 5].map((n) => (
				<StarIcon key={n} filled={n <= r} />
			))}
		</span>
	);
}

export function formatDate(value) {
	if (!value) return '';
	try {
		const d = new Date(value);
		if (Number.isNaN(d.getTime())) return '';
		return d.toLocaleDateString('en-AU', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
		});
	} catch (_) {
		return '';
	}
}

export function getReviewPhotoUrl(record) {
	if (record && record.pet_photo) {
		return pb.files.getUrl(record, record.pet_photo);
	}
	return '';
}

export function averageRating(reviews) {
	if (!reviews || reviews.length === 0) return 0;
	const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
	return sum / reviews.length;
}
