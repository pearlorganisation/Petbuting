import React from 'react';
import { getSearchResultsHref } from '../search/searchConstants.js';
import SearchBarView, { toSearchBarStyle } from '../search/SearchBarView.jsx';
import { useSiteSearch } from '../search/useSiteSearch.js';

/**
 * The Search element: runs its own query and shows the result dropdown.
 *
 * Submitting navigates to the synthesized results page, which runs a second,
 * wider query of its own.
 */
export default function SearchBar({
	id,
	className,
	locale,
	scopes = [],
	searchResultsHref = '',
	placeholderText,
	noResultsText,
	productsLabel,
	blogLabel,
	otherLabel,
	seeAllResultsText,
	...styleProps
}) {
	const {
		searchTerm,
		updateSearchTerm,
		formattedSearchResults,
		isSearchResultsLoading,
	} = useSiteSearch({
		locale,
		scopes,
	});

	const submitHandler = () => {
		const href = getSearchResultsHref(searchResultsHref, searchTerm);

		if (searchTerm && href) {
			window.location.assign(href);
		}
	};

	return (
		<SearchBarView
			id={id}
			className={className}
			style={toSearchBarStyle(styleProps)}
			searchTerm={searchTerm}
			results={formattedSearchResults}
			isLoading={isSearchResultsLoading}
			placeholderText={placeholderText}
			noResultsText={noResultsText}
			productsLabel={productsLabel}
			blogLabel={blogLabel}
			otherLabel={otherLabel}
			seeAllResultsText={seeAllResultsText}
			seeAllResultsHref={getSearchResultsHref(searchResultsHref, searchTerm)}
			onSearchTermChange={updateSearchTerm}
			onSubmit={submitHandler}
		/>
	);
}
