import { useCallback, useEffect, useRef, useState } from 'react';
import {
	DEFAULT_MAX_PRODUCTS_TO_FETCH,
	PRODUCT_TYPE_SUBSCRIPTION,
	toProductSearchItem,
} from './productSearchResult.js';
import { SEARCH_DEBOUNCE_MS } from './searchConstants.js';

/**
 * Free-text product search over the products this site's sales channel sells.
 *
 * The endpoint is reached through the generated EcommerceApi, which is imported
 * lazily so a site whose visitor never searches products never loads it.
 */
export function useProductSearch({ isEnabled, pageSize = DEFAULT_MAX_PRODUCTS_TO_FETCH }) {
	const [isSearchResultsLoading, setIsSearchResultsLoading] = useState(false);
	const [results, setResults] = useState(null);
	const [totalCount, setTotalCount] = useState(0);

	const latestSearchId = useRef(0);
	const debounceRef = useRef(null);

	const runSearch = useCallback(async (term) => {
		if (!isEnabled || !term) {
			setResults(null);
			setTotalCount(0);
			setIsSearchResultsLoading(false);

			return;
		}

		latestSearchId.current += 1;

		const searchId = latestSearchId.current;

		setIsSearchResultsLoading(true);

		try {
			const api = await import('@/api/EcommerceApi.js');

			if (!api.searchProducts) {
				throw new Error('searchProducts is unavailable');
			}

			const { products, count } = await api.searchProducts({
				query: term,
				pageSize,
			});

			if (searchId !== latestSearchId.current) {
				return;
			}

			// The channel route takes a single `type`, not `exclude_types`, so subscriptions
			// are dropped here rather than by the query.
			const visibleProducts = (products || []).filter(
				(product) => product?.type?.value !== PRODUCT_TYPE_SUBSCRIPTION,
			);

			setResults(visibleProducts.map((product) => toProductSearchItem(product)));
			setTotalCount(count || visibleProducts.length);
		} catch (error) {
			console.error('Product search unavailable:', error);

			if (searchId !== latestSearchId.current) {
				return;
			}

			// `[]` over `null`: callers treat `null` as "not searched yet" and wait forever.
			setResults([]);
			setTotalCount(0);
		}

		setIsSearchResultsLoading(false);
	}, [isEnabled, pageSize]);

	const updateSearchTerm = useCallback((newValue) => {
		clearTimeout(debounceRef.current);
		debounceRef.current = setTimeout(() => {
			void runSearch(newValue);
		}, SEARCH_DEBOUNCE_MS);
	}, [runSearch]);

	useEffect(() => () => clearTimeout(debounceRef.current), []);

	return {
		updateSearchTerm,
		isSearchResultsLoading,
		results,
		totalCount,
	};
}
