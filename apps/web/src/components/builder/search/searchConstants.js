export const SEARCH_WITHIN_PRODUCTS = 'products';
export const SEARCH_WITHIN_BLOG = 'blog';
export const SEARCH_WITHIN_OTHER = 'other';

/** Fixed order, so a reordered `scopes` array cannot shuffle sections or result allocation. */
export const SEARCH_WITHIN_SECTION_ORDER = [
	SEARCH_WITHIN_PRODUCTS,
	SEARCH_WITHIN_BLOG,
	SEARCH_WITHIN_OTHER,
];

export const CONTENT_SEARCH_WITHIN_SCOPES = [SEARCH_WITHIN_BLOG, SEARCH_WITHIN_OTHER];

export const SEARCH_DEBOUNCE_MS = 400;
export const SEARCH_MAX_RESULTS = 6;
export const SEARCH_RESULTS_PAGE_SIZE = 20;
export const SEARCH_RESULTS_QUERY_PARAM = 'q';
/**
 * Products are fetched as one over-fetched page and paged client-side, so switching pages
 * costs no request. Stays under the endpoint's 200-item limit.
 */
export const SEARCH_PAGE_MAX_PRODUCTS = 100;

/**
 * Every scope gets an equal base allowance, then leftover slots are handed out one at a
 * time cycling through the scopes, so a scope with many hits cannot starve the others.
 */
export function allocateSearchResults(resultsByScope, maxResults = SEARCH_MAX_RESULTS) {
	if (!resultsByScope.length) {
		return [];
	}

	const baseCap = Math.floor(maxResults / resultsByScope.length);
	const takenCounts = resultsByScope.map((results) => Math.min(results.length, baseCap));
	const hasUntakenResults = (index) => takenCounts[index] < resultsByScope[index].length;

	let remaining = maxResults - takenCounts.reduce((total, count) => total + count, 0);
	let scopeIndex = 0;

	while (remaining > 0 && takenCounts.some((_, index) => hasUntakenResults(index))) {
		if (hasUntakenResults(scopeIndex)) {
			takenCounts[scopeIndex] += 1;
			remaining -= 1;
		}

		scopeIndex = (scopeIndex + 1) % resultsByScope.length;
	}

	return resultsByScope.flatMap((results, index) => results.slice(0, takenCounts[index]));
}

export function getSearchResultsHref(searchResultsHref, searchTerm) {
	if (!searchResultsHref) {
		return '';
	}

	return `${searchResultsHref}?${SEARCH_RESULTS_QUERY_PARAM}=${encodeURIComponent(searchTerm)}`;
}
