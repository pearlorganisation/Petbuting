import { useCallback, useEffect, useRef, useState } from 'react';
import { SEARCH_DEBOUNCE_MS, SEARCH_MAX_RESULTS } from './searchConstants.js';
import { getSearchResultExcerpt } from './searchHighlight.js';

let searchIndexPromise = null;

/**
 * The index is imported lazily so it lands in its own chunk rather than the
 * initial bundle, and a site whose visitor never searches never downloads it.
 */
function loadSearchIndex() {
	if (!searchIndexPromise) {
		searchIndexPromise = import('@/data/searchIndex')
			.then((module) => module.default)
			.catch((error) => {
				searchIndexPromise = null;

				throw error;
			});
	}

	return searchIndexPromise;
}

function getIsPublished(publishDate) {
	if (!publishDate) {
		return true;
	}

	const publishTimestamp = new Date(publishDate).setHours(0, 0, 0, 0);

	if (Number.isNaN(publishTimestamp)) {
		return false;
	}

	return publishTimestamp <= new Date().setHours(0, 0, 0, 0);
}

function getMatchScore(entry, tokens) {
	const title = String(entry.title || '').toLowerCase();
	const text = String(entry.text || '').toLowerCase();

	let score = 0;

	for (const token of tokens) {
		if (title.includes(token)) {
			score += 4;
		} else if (text.includes(token)) {
			score += 1;
		} else {
			return 0;
		}
	}

	return score;
}

function toSearchItem(entry, searchTerm) {
	return {
		id: entry.id,
		title: entry.title || '',
		href: entry.route,
		thumbnail: entry.thumbnail || '',
		excerpt: getSearchResultExcerpt(entry.text, searchTerm),
		type: entry.scope,
		date: entry.date || '',
		categoryIds: entry.categoryIds || [],
		price: '',
		oldPrice: null,
		isInStock: true,
	};
}

/**
 * Query the emitted content index for the blog and other-pages scopes.
 *
 * A missing or unreadable index degrades to empty results rather than throwing,
 * matching how the published builder site behaves before it has been indexed.
 */
export function useContentSearch({ locale, scopes, maxResultsPerScope = SEARCH_MAX_RESULTS }) {
	const [isSearchResultsLoading, setIsSearchResultsLoading] = useState(false);
	const [resultsByScope, setResultsByScope] = useState(null);
	const [countsByScope, setCountsByScope] = useState(null);

	const matchesByScope = useRef({});
	const latestSearchId = useRef(0);
	const debounceRef = useRef(null);
	const scopesKey = scopes.join(',');

	const runSearch = useCallback(async (term) => {
		const activeScopes = scopesKey ? scopesKey.split(',') : [];

		if (!term || !activeScopes.length) {
			matchesByScope.current = {};
			setResultsByScope(null);
			setCountsByScope(null);
			setIsSearchResultsLoading(false);

			return;
		}

		latestSearchId.current += 1;

		const searchId = latestSearchId.current;

		setIsSearchResultsLoading(true);

		let index = {};

		try {
			index = await loadSearchIndex();
		} catch (error) {
			console.error('Content search unavailable:', error);
		}

		if (searchId !== latestSearchId.current) {
			return;
		}

		const tokens = term.trim().toLowerCase().split(/\s+/).filter(Boolean);
		const entries = (index?.[locale] ?? []).filter((entry) => getIsPublished(entry.publishDate));

		matchesByScope.current = Object.fromEntries(activeScopes.map((scope) => [
			scope,
			entries
				.filter((entry) => entry.scope === scope)
				.map((entry) => ({
					entry,
					score: getMatchScore(entry, tokens),
				}))
				.filter(({ score }) => score > 0)
				.sort((first, second) => second.score - first.score)
				.map(({ entry }) => entry),
		]));

		setCountsByScope(Object.fromEntries(activeScopes.map((scope) => [
			scope,
			matchesByScope.current[scope].length,
		])));
		setResultsByScope(Object.fromEntries(activeScopes.map((scope) => [
			scope,
			matchesByScope.current[scope]
				.slice(0, maxResultsPerScope)
				.map((entry) => toSearchItem(entry, term)),
		])));
		setIsSearchResultsLoading(false);
	}, [locale, scopesKey, maxResultsPerScope]);

	const updateSearchTerm = useCallback((newValue) => {
		clearTimeout(debounceRef.current);
		debounceRef.current = setTimeout(() => {
			void runSearch(newValue);
		}, SEARCH_DEBOUNCE_MS);
	}, [runSearch]);

	useEffect(() => () => clearTimeout(debounceRef.current), []);

	const getResultsWindow = useCallback((scope, offset, limit, term) => (
		(matchesByScope.current[scope] ?? [])
			.slice(offset, offset + limit)
			.map((entry) => toSearchItem(entry, term))
	), []);

	return {
		updateSearchTerm,
		getResultsWindow,
		isSearchResultsLoading,
		resultsByScope,
		countsByScope,
	};
}
