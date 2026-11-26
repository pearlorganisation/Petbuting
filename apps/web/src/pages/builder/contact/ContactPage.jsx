import React from 'react';
import { Helmet } from 'react-helmet';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import Footer from '@/pages/builder/shared/Footer';
import Section1 from './Section1';
import Section2 from './Section2';
import Section3 from './Section3';
import Section4 from './Section4';
import Section5 from './Section5';
import Section6 from './Section6';
import Section7 from './Section7';
import './contact.css';

const GOOGLE_FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

const PAGE_STYLE = {
	'--font-primary': "'Young Serif', serif",
	'--font-secondary': "'Hanken Grotesk', sans-serif",
	'--body-font-family': "'Hanken Grotesk', sans-serif",
	'--body-font-size': '16px',
	'--body-line-height': '1.7',
};

export default function ContactPage() {
	return (
		<>
			<Helmet>
				<html lang="en" />
				<title>Contact Pet Bunting | Personalised Pet Tags &amp; Custom Gifts</title>
				<meta
					name="description"
					content="Contact Pet Bunting for personalised metal and wooden pet name tags, custom printed mugs, pet accessories, gifts, delivery enquiries and customer support in Australia."
				/>
			</Helmet>
			<Page pageId="contact" locale="system" style={PAGE_STYLE} googleFontsHref={GOOGLE_FONTS_HREF}>
				<div className="pb-ct-page">
					<Header />
					<div className="page__blocks">
						<Section1 />
						<Section2 />
						<Section3 />
						<Section4 />
						<Section5 />
						<Section6 />
						<Section7 />
						<Footer />
					</div>
				</div>
			</Page>
		</>
	);
}
