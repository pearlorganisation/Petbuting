import React, { useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import Footer from '@/pages/builder/shared/Footer';
import pb from '@/lib/pocketbaseClient';
import Section1 from './Section1';
import Section2 from './Section2';
import Section3 from './Section3';
import Section4 from './Section4';
import './reviews.css';

const GOOGLE_FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

const PAGE_STYLE = {
	'--font-primary': "'Young Serif', serif",
	'--font-secondary': "'Hanken Grotesk', sans-serif",
	'--body-font-family': "'Hanken Grotesk', sans-serif",
	'--body-font-size': '16px',
	'--body-line-height': '1.7',
};

export default function ReviewsPage() {
	const [reviews, setReviews] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const loadReviews = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const records = await pb.collection('reviews').getFullList({
				sort: '-created',
			});
			setReviews(records);
		} catch (e) {
			setError(e);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		loadReviews();
	}, [loadReviews]);

	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>Customer Reviews | Pet Bunting</title>
				<meta
					name="description"
					content="Read customer reviews of Pet Bunting personalised metal pet tags, wooden name tags, custom printed mugs and unique pet accessories."
				/>
			</Helmet>
			<Page pageId="reviews" locale="system" style={PAGE_STYLE} googleFontsHref={GOOGLE_FONTS_HREF}>
				<div className="pb-rv-page">
					<Header />
					<div className="page__blocks">
						<Section1 reviews={reviews} loading={loading} />
						<Section2 reviews={reviews} loading={loading} error={error} />
						<Section3 onSubmitted={loadReviews} />
						<Section4 />
						<Footer />
					</div>
				</div>
			</Page>
		</>
	);
}
