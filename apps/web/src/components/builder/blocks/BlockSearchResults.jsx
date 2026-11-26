import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import SmartLink from '../SmartLink.jsx';
import ProductListPagination from './ProductListPagination.jsx';
import {
	getSearchResultsHref,
	SEARCH_PAGE_MAX_PRODUCTS,
	SEARCH_RESULTS_PAGE_SIZE,
	SEARCH_RESULTS_QUERY_PARAM,
	SEARCH_WITHIN_BLOG,
	SEARCH_WITHIN_OTHER,
	SEARCH_WITHIN_PRODUCTS,
	SEARCH_WITHIN_SECTION_ORDER,
} from '../search/searchConstants.js';
import { splitOnSearchTerm } from '../search/searchHighlight.js';
import SearchBarView, { toSearchBarStyle } from '../search/SearchBarView.jsx';
import { useSiteSearch } from '../search/useSiteSearch.js';
import { getFormattedNumericDate } from './blogHelpers.js';
import '../styles/search-results.css';

const DEFAULT_RESULTS_FOUND_TEXT = '{count} results found for "{query}"';
const DEFAULT_RESULTS_FOUND_TEXT_SINGULAR = '{count} result found for "{query}"';

function Highlighted({ text, searchTerm }) {
	return splitOnSearchTerm(text, searchTerm).map((segment, index) => (
		segment.isMatch
			? <mark key={`mark-${index}`}>{segment.text}</mark>
			: <React.Fragment key={`text-${index}`}>{segment.text}</React.Fragment>
	));
}

function ResultThumbnail({ result }) {
	if (!result.thumbnail) {
		return <div className="search-results__thumbnail search-results__thumbnail--generic" />;
	}

	return (
		<img
			className="search-results__thumbnail"
			src={result.thumbnail}
			alt={result.title}
			loading="lazy"
		/>
	);
}

function SearchResultsContentList({ results, searchTerm, isDateShown }) {
	return (
		<ul className="search-results__list">
			{results.map((result) => (
				<li key={result.id} className="search-results__list-item">
					<SmartLink className="search-results__list-link" href={result.href}>
						<ResultThumbnail result={result} />
						<div className="search-results__list-content">
							<h2 className="search-results__list-title">
								<Highlighted text={result.title} searchTerm={searchTerm} />
							</h2>
							{isDateShown && result.date ? (
								<p className="search-results__list-meta">{getFormattedNumericDate(result.date)}</p>
							) : null}
							{result.excerpt ? (
								<p className="search-results__list-excerpt">
									<Highlighted text={result.excerpt} searchTerm={searchTerm} />
								</p>
							) : null}
						</div>
					</SmartLink>
				</li>
			))}
		</ul>
	);
}

function SearchResultsProductGrid({ results, searchTerm }) {
	return (
		<ul className="search-results__grid">
			{results.map((result) => (
				<li key={result.id} className="search-results__grid-item">
					<a className="search-results__grid-link" href={result.href}>
						<ResultThumbnail result={result} />
						<h2 className="search-results__grid-title">
							<Highlighted text={result.title} searchTerm={searchTerm} />
						</h2>
						<p className="search-results__grid-price">
							{!result.isInStock ? (
								<span className="search-results__sold-out">Sold out</span>
							) : (
								<>
									{result.oldPrice ? (
										<span className="search-results__sale-price">{result.oldPrice}</span>
									) : null}
									{result.price}
								</>
							)}
						</p>
					</a>
				</li>
			))}
		</ul>
	);
}

function readQueryFromLocation() {
	if (typeof window === 'undefined') {
		return '';
	}

	return new URLSearchParams(window.location.search).get(SEARCH_RESULTS_QUERY_PARAM) ?? '';
}

/**
 * The synthesized search results page.
 *
 * Runs a wider query than the dropdown, tabs between the scopes that produced
 * hits, and pages through one scope at a time.
 */
export default function BlockSearchResults({
	blockId,
	style = {},
	searchBar = {},
	title = 'Search results',
	resultsFoundText,
	resultsFoundTextSingular,
	noResultsText,
	filterLabel = 'Show',
}) {
	const {
		updateSearchTerm,
		getResultsWindow,
		countsByScope,
		productReachableCount,
		isSearchResultsLoading,
		enabledScopes,
	} = useSiteSearch({
		locale: searchBar.locale,
		scopes: searchBar.scopes || [],
		productPageSize: SEARCH_PAGE_MAX_PRODUCTS,
		maxContentResultsPerScope: SEARCH_RESULTS_PAGE_SIZE,
	});

	const [query, setQuery] = useState('');
	const [inputTerm, setInputTerm] = useState('');
	const [activeScope, setActiveScope] = useState(null);
	const [pageByScope, setPageByScope] = useState({});
	// The engines debounce, so `isSearchResultsLoading` stays false long enough to render stale counts.
	const [isSearchPending, setIsSearchPending] = useState(false);

	const applyQuery = useCallback((nextQuery) => {
		setQuery(nextQuery);
		setInputTerm(nextQuery);
		setPageByScope({});
		setActiveScope(null);
		setIsSearchPending(Boolean(nextQuery) && enabledScopes.length > 0);
		updateSearchTerm(nextQuery);
	}, [enabledScopes.length, updateSearchTerm]);

	const applyQueryRef = useRef(applyQuery);

	applyQueryRef.current = applyQuery;

	useEffect(() => {
		applyQueryRef.current(readQueryFromLocation());

		const popStateHandler = () => applyQueryRef.current(readQueryFromLocation());

		window.addEventListener('popstate', popStateHandler);

		return () => window.removeEventListener('popstate', popStateHandler);
	}, []);

	useEffect(() => {
		if (countsByScope !== null) {
			setIsSearchPending(false);
		}
	}, [countsByScope]);

	const scopes = useMemo(() => SEARCH_WITHIN_SECTION_ORDER
		.filter((scope) => (countsByScope?.[scope] ?? 0) > 0)
		.map((scope) => ({
			scope,
			label: {
				[SEARCH_WITHIN_PRODUCTS]: searchBar.productsLabel || 'Products',
				[SEARCH_WITHIN_BLOG]: searchBar.blogLabel || 'Blog posts',
				[SEARCH_WITHIN_OTHER]: searchBar.otherLabel || 'Other',
			}[scope],
			count: countsByScope?.[scope] ?? 0,
			// Products report more matches than they can page through, so `count` would offer empty pages.
			reachableCount: scope === SEARCH_WITHIN_PRODUCTS
				? productReachableCount
				: countsByScope?.[scope] ?? 0,
		})), [countsByScope, productReachableCount, searchBar]);

	useEffect(() => {
		setActiveScope((current) => {
			if (current && scopes.some(({ scope }) => scope === current)) {
				return current;
			}

			return scopes[0]?.scope ?? null;
		});
	}, [scopes]);

	const activeScopeMeta = scopes.find(({ scope }) => scope === activeScope);
	const currentPage = (activeScope && pageByScope[activeScope]) || 1;
	const pageCount = Math.ceil((activeScopeMeta?.reachableCount ?? 0) / SEARCH_RESULTS_PAGE_SIZE);

	// `countsByScope` changes exactly when a search settles, which is when the window is ready.
	const results = useMemo(() => {
		if (!activeScope) {
			return [];
		}

		return getResultsWindow(
			activeScope,
			(currentPage - 1) * SEARCH_RESULTS_PAGE_SIZE,
			SEARCH_RESULTS_PAGE_SIZE,
		);
	}, [activeScope, currentPage, countsByScope, getResultsWindow]);

	const isCountLoading = isSearchPending || isSearchResultsLoading;
	const countText = useMemo(() => {
		const count = activeScopeMeta?.count ?? 0;
		const template = count === 1
			? resultsFoundTextSingular || DEFAULT_RESULTS_FOUND_TEXT_SINGULAR
			: resultsFoundText || DEFAULT_RESULTS_FOUND_TEXT;

		return template
			.replace('{count}', () => `${count}`)
			.replace('{query}', () => query);
	}, [activeScopeMeta, query, resultsFoundText, resultsFoundTextSingular]);

	const submitHandler = () => {
		const nextQuery = inputTerm.trim();

		if (nextQuery === query) {
			return;
		}

		const nextHref = getSearchResultsHref(searchBar.searchResultsHref, nextQuery);

		if (nextHref) {
			window.history.pushState({}, '', nextHref);
		}

		applyQuery(nextQuery);
	};

	const areTabsShown = scopes.length > 1;
	const isEmptyStateShown = Boolean(query) && !isCountLoading && !scopes.length;
	const areResultsShown = Boolean(query) && !isCountLoading && Boolean(scopes.length);

	return (
		<section id={blockId} className="block search-results" style={style} data-block-id={blockId}>
			<div className="search-results__container">
				<div className="search-results__header">
					<h1 className="search-results__title">{title}</h1>
					<div className="search-results__input">
						<SearchBarView
							style={toSearchBarStyle(searchBar)}
							searchTerm={inputTerm}
							isLoading={isCountLoading}
							isDropdownEnabled={false}
							placeholderText={searchBar.placeholderText}
							onSearchTermChange={setInputTerm}
							onSubmit={submitHandler}
						/>
					</div>
				</div>

				{isEmptyStateShown ? (
					<p className="search-results__empty">
						{noResultsText || searchBar.noResultsText || 'No results found'}
					</p>
				) : null}

				{areResultsShown ? (
					<div className="search-results__body">
						<p className="search-results__count">{countText}</p>

						{areTabsShown ? (
							<div className="search-results__filter">
								<span className="search-results__filter-label">{filterLabel}</span>
								<div className="search-results__tabs" role="tablist">
									{scopes.map(({ scope, label, count }) => (
										<button
											key={scope}
											type="button"
											role="tab"
											aria-selected={scope === activeScope}
											className={[
												'search-results__tab',
												scope === activeScope ? 'search-results__tab--active' : '',
											].filter(Boolean).join(' ')}
											onClick={() => setActiveScope(scope)}
										>
											{`${label} (${count})`}
										</button>
									))}
								</div>
								<select
									className="search-results__select"
									aria-label={filterLabel}
									value={activeScope ?? ''}
									onChange={(event) => setActiveScope(event.target.value)}
								>
									{scopes.map(({ scope, label, count }) => (
										<option key={scope} value={scope}>{`${label} (${count})`}</option>
									))}
								</select>
							</div>
						) : null}

						{activeScope === SEARCH_WITHIN_PRODUCTS ? (
							<SearchResultsProductGrid
								results={results}
								searchTerm={query}
							/>
						) : (
							<SearchResultsContentList
								results={results}
								searchTerm={query}
								isDateShown={activeScope === SEARCH_WITHIN_BLOG}
							/>
						)}

						<div className="search-results__pagination">
							<ProductListPagination
								currentPage={currentPage}
								pageCount={pageCount}
								onPageChange={(page) => setPageByScope((pages) => ({
									...pages,
									[activeScope]: page,
								}))}
							/>
						</div>
					</div>
				) : null}
			</div>
		</section>
	);
}
