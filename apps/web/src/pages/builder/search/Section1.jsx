import React from 'react';
import BlockSearchResults from '@/components/builder/blocks/BlockSearchResults';

export default function Section1() {
	return (
		<BlockSearchResults
			blockId={"search-results-block"}
			style={{
				"--block-padding-top": "80px",
				"--block-padding": "80px 16px",
				"--block-padding-right": "16px",
				"--block-padding-bottom": "80px",
				"--block-padding-left": "16px",
				"--m-block-padding": "48px 16px",
				"--content-width": "1224px"
			}}
			searchBar={{
				id: "zwudOq",
				locale: "system",
				scopes: [
					"products",
					"other"
				],
				searchResultsHref: "/search",
				placeholderText: "Search",
				noResultsText: "No results found",
				productsLabel: "Products",
				blogLabel: "Blog posts",
				otherLabel: "Other",
				seeAllResultsText: "See all results",
				fontFamily: "Roboto",
				borderRadius: 16,
				fillColor: "rgb(255, 255, 255)",
				fillColorHover: "rgb(255, 255, 255)",
				textAndIconColor: "rgb(114, 117, 134)",
				textAndIconColorHover: "rgb(29, 30, 32)",
				borderColor: "rgb(218, 220, 224)",
				borderColorHover: "rgba(29, 30, 32)",
				resultItemHoverColor: "rgba(0, 0, 0, 0.06)"
			}}
			title={"Search results"}
			resultsFoundText={"{count} results found for \"{query}\""}
			resultsFoundTextSingular={"{count} result found for \"{query}\""}
			noResultsText={"We couldn't find anything matching your search. Try another keyword."}
			filterLabel={"Show"}
		/>
	);
}
