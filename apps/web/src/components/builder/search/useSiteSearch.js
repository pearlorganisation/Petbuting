import { useCallback, useMemo, useState } from 'react';
import {
	allocateSearchResults,
	CONTENT_SEARCH_WITHIN_SCOPES,
	SEARCH_MAX_RESULTS,
	SEARCH_WITHIN_PRODUCTS,
	SEARCH_WITHIN_SECTION_ORDER,
} from './searchConstants.js';
import { useContentSearch } from './useContentSearch.js';
import { useProductSearch } from './useProductSearch.js';

/**
 * Merge the content index and the product index behind one search term.
 *
 * Results stay `null` until at least one enabled engine has produced a set, so
 * the dropdown does not flash an empty state while the debounce is pending.
 */
export function useSiteSearch({
	locale,
	scopes = [],
	productPageSize,
	maxContentResultsPerScope = SEARCH_MAX_RESULTS,
	maxDropdownResults = SEARCH_MAX_RESULTS,
}) {
	const [searchTerm, setSearchTerm] = useState('');

	const enabledScopes = useMemo(
		() => SEARCH_WITHIN_SECTION_ORDER.filter((scope) => scopes.includes(scope)),
		[scopes],
	);
	const contentScopes = useMemo(
		() => enabledScopes.filter((scope) => CONTENT_SEARCH_WITHIN_SCOPES.includes(scope)),
		[enabledScopes],
	);
	const isProductSearchEnabled = enabledScopes.includes(SEARCH_WITHIN_PRODUCTS);

	const productSearch = useProductSearch({
		isEnabled: isProductSearchEnabled,
		pageSize: productPageSize,
	});
	const contentSearch = useContentSearch({
		locale,
		scopes: contentScopes,
		maxResultsPerScope: maxContentResultsPerScope,
	});

	const isSearchResultsLoading = (isProductSearchEnabled && productSearch.isSearchResultsLoading)
		|| (contentScopes.length > 0 && contentSearch.isSearchResultsLoading);

	const formattedSearchResults = useMemo(() => {
		const productResults = isProductSearchEnabled ? productSearch.results : null;
		const contentResults = contentScopes.length > 0 ? contentSearch.resultsByScope : null;

		if (productResults === null && contentResults === null) {
			return null;
		}

		return allocateSearchResults(
			enabledScopes.map((scope) => {
				if (scope === SEARCH_WITHIN_PRODUCTS) {
					return productResults ?? [];
				}

				return contentResults?.[scope] ?? [];
			}),
			maxDropdownResults,
		);
	}, [
		enabledScopes,
		contentScopes.length,
		isProductSearchEnabled,
		productSearch.results,
		contentSearch.resultsByScope,
		maxDropdownResults,
	]);

	const countsByScope = useMemo(() => {
		const hasProductCount = isProductSearchEnabled && productSearch.results !== null;
		const contentCounts = contentScopes.length > 0 ? contentSearch.countsByScope : null;

		if (!hasProductCount && contentCounts === null) {
			return null;
		}

		return Object.fromEntries(enabledScopes.map((scope) => [
			scope,
			scope === SEARCH_WITHIN_PRODUCTS
				? productSearch.totalCount
				: contentCounts?.[scope] ?? 0,
		]));
	}, [
		enabledScopes,
		contentScopes.length,
		isProductSearchEnabled,
		productSearch.results,
		productSearch.totalCount,
		contentSearch.countsByScope,
	]);

	// Products report more matches than one over-fetched page can page through.
	const productReachableCount = productSearch.results?.length ?? 0;

	const getResultsWindow = useCallback((scope, offset, limit) => {
		if (scope === SEARCH_WITHIN_PRODUCTS) {
			return (productSearch.results ?? []).slice(offset, offset + limit);
		}

		return contentSearch.getResultsWindow(scope, offset, limit, searchTerm);
	}, [productSearch.results, contentSearch.getResultsWindow, searchTerm]);

	const updateSearchTerm = useCallback((newValue) => {
		setSearchTerm(newValue);

		if (isProductSearchEnabled) {
			productSearch.updateSearchTerm(newValue);
		}

		if (contentScopes.length > 0) {
			contentSearch.updateSearchTerm(newValue);
		}
	}, [
		isProductSearchEnabled,
		contentScopes.length,
		productSearch.updateSearchTerm,
		contentSearch.updateSearchTerm,
	]);

	return {
		searchTerm,
		updateSearchTerm,
		getResultsWindow,
		formattedSearchResults,
		countsByScope,
		productReachableCount,
		isSearchResultsLoading,
		enabledScopes,
	};
}
