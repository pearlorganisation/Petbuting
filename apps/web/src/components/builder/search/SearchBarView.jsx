import React, {
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import {
	CONTENT_SEARCH_WITHIN_SCOPES,
	SEARCH_WITHIN_BLOG,
	SEARCH_WITHIN_OTHER,
	SEARCH_WITHIN_PRODUCTS,
	SEARCH_WITHIN_SECTION_ORDER,
} from './searchConstants.js';
import { splitOnSearchTerm } from './searchHighlight.js';
import '../styles/search-bar.css';

const IMAGE_DIMENSIONS_PX = 48;

function Highlighted({ text, searchTerm }) {
	return splitOnSearchTerm(text, searchTerm).map((segment, index) => (
		segment.isMatch
			? <mark key={`mark-${index}`}>{segment.text}</mark>
			: <React.Fragment key={`text-${index}`}>{segment.text}</React.Fragment>
	));
}

function SearchResultItem({
	result,
	searchTerm,
	isHighlighted,
	itemRef,
	onHighlight,
}) {
	const isContentResult = CONTENT_SEARCH_WITHIN_SCOPES.includes(result.type);

	return (
		<a
			ref={itemRef}
			href={result.href}
			className={[
				'search-result-item',
				isHighlighted ? 'search-result-item--highlighted' : '',
			].filter(Boolean).join(' ')}
			onMouseOver={onHighlight}
			onFocus={onHighlight}
		>
			{result.thumbnail ? (
				<img
					src={result.thumbnail}
					alt={result.title}
					className="search-result-item__image"
					width={IMAGE_DIMENSIONS_PX}
					height={IMAGE_DIMENSIONS_PX}
					loading="lazy"
				/>
			) : (
				<div className="search-result-item__image search-result-item__image--generic" />
			)}
			<div className="search-result-item__content">
				<h3 className="search-result-item__title">
					<Highlighted text={result.title} searchTerm={searchTerm} />
				</h3>
				{isContentResult ? (
					result.excerpt ? (
						<p className="search-result-item__excerpt">
							<Highlighted text={result.excerpt} searchTerm={searchTerm} />
						</p>
					) : null
				) : (
					<p className="search-result-item__price">
						{!result.isInStock ? (
							<span className="search-result-item__sold-out">Sold out</span>
						) : (
							<>
								{result.oldPrice ? (
									<span className="search-result-item__sale-price">{result.oldPrice}</span>
								) : null}
								{result.price}
							</>
						)}
					</p>
				)}
			</div>
		</a>
	);
}

export function toSearchBarStyle({
	fontFamily,
	borderRadius = 4,
	fillColor,
	fillColorHover,
	textAndIconColor,
	textAndIconColorHover,
	borderColor,
	borderColorHover,
	resultItemHoverColor = 'rgba(0, 0, 0, 0.06)',
}) {
	return {
		'--search-font-family': fontFamily || undefined,
		'--search-border-radius': `${borderRadius}px`,
		'--search-fill': fillColor || undefined,
		'--search-fill-hover': fillColorHover || fillColor || undefined,
		'--search-text': textAndIconColor || undefined,
		'--search-text-hover': textAndIconColorHover || textAndIconColor || undefined,
		'--search-border': borderColor || undefined,
		'--search-border-hover': borderColorHover || borderColor || undefined,
		'--search-item-hover': resultItemHoverColor,
	};
}

/**
 * Presentational search input with its result dropdown.
 *
 * Owns no search state: the element wrapper and the results block each run their
 * own query and hand the outcome down, so the results page can reuse the input
 * without a second dropdown.
 */
export default function SearchBarView({
	id,
	className,
	style,
	searchTerm = '',
	results = null,
	isLoading = false,
	isDropdownEnabled = true,
	placeholderText = 'Search',
	noResultsText = 'No results found',
	productsLabel = 'Products',
	blogLabel = 'Blog posts',
	otherLabel = 'Other',
	seeAllResultsText = 'See all results',
	seeAllResultsHref = '',
	onSearchTermChange,
	onSubmit,
}) {
	const containerRef = useRef(null);
	const itemRefs = useRef([]);
	const [isDropdownVisible, setIsDropdownVisible] = useState(false);
	const [highlightedIndex, setHighlightedIndex] = useState(-1);

	useEffect(() => {
		setIsDropdownVisible(isDropdownEnabled && results !== null);
		setHighlightedIndex(-1);
	}, [isDropdownEnabled, results]);

	useEffect(() => {
		if (!isDropdownEnabled) {
			return undefined;
		}

		const documentClickHandler = (event) => {
			if (containerRef.current && !containerRef.current.contains(event.target)) {
				setIsDropdownVisible(false);
				setHighlightedIndex(-1);
			}
		};

		document.addEventListener('click', documentClickHandler);

		return () => document.removeEventListener('click', documentClickHandler);
	}, [isDropdownEnabled]);

	const sectionLabels = useMemo(() => ({
		[SEARCH_WITHIN_PRODUCTS]: productsLabel,
		[SEARCH_WITHIN_BLOG]: blogLabel,
		[SEARCH_WITHIN_OTHER]: otherLabel,
	}), [productsLabel, blogLabel, otherLabel]);

	// Relies on the caller handing results over already grouped by scope, in this order.
	const sections = useMemo(() => SEARCH_WITHIN_SECTION_ORDER
		.map((scope) => ({
			label: sectionLabels[scope],
			firstResultIndex: results?.findIndex((result) => result.type === scope) ?? -1,
		}))
		.filter(({ firstResultIndex }) => firstResultIndex !== -1), [results, sectionLabels]);
	const areSectionLabelsShown = sections.length > 1;

	// Submits even on zero hits — the results page is the only route to a "nothing found" recovery.
	const submitHandler = () => {
		const highlightedItem = itemRefs.current[highlightedIndex];

		if (isDropdownEnabled && highlightedItem) {
			highlightedItem.click();

			return;
		}

		onSubmit?.();
	};

	const keyDownHandler = (event) => {
		if (event.key === 'ArrowDown') {
			event.preventDefault();

			if (isDropdownEnabled && results) {
				setHighlightedIndex((index) => Math.min(index + 1, results.length - 1));
			}

			return;
		}

		if (event.key === 'ArrowUp') {
			event.preventDefault();

			if (isDropdownEnabled) {
				setHighlightedIndex((index) => (index > 0 ? index - 1 : index));
			}

			return;
		}

		if (event.key === 'Enter') {
			submitHandler();
		}
	};

	const clearHandler = () => {
		setIsDropdownVisible(false);
		setHighlightedIndex(-1);
		onSearchTermChange?.('');
	};

	const isClearButtonShown = isDropdownEnabled ? isDropdownVisible : Boolean(searchTerm);
	const isSeeAllResultsShown = Boolean(results?.length) && Boolean(seeAllResultsHref);

	return (
		<div
			ref={containerRef}
			id={id}
			data-element-id={id}
			className={['site-element-search-bar', className].filter(Boolean).join(' ')}
			style={style}
		>
			<div
				className={[
					'site-element-search-bar__input-wrapper',
					isLoading ? 'site-element-search-bar__input-wrapper--loading' : '',
				].filter(Boolean).join(' ')}
			>
				<input
					type="search"
					className="site-element-search-bar__input"
					placeholder={placeholderText}
					aria-label={placeholderText}
					value={searchTerm}
					onChange={(event) => onSearchTermChange?.(event.target.value)}
					onKeyDown={keyDownHandler}
				/>
				{isClearButtonShown ? (
					<button
						type="button"
						className="site-element-search-bar__dropdown-close"
						aria-label="Clear search"
						onClick={clearHandler}
					/>
				) : null}
			</div>

			{isDropdownVisible ? (
				<div className="site-element-search-bar__dropdown">
					<ul className="site-element-search-bar__dropdown-list">
						{results?.length ? results.map((result, index) => {
							const section = areSectionLabelsShown
								? sections.find(({ firstResultIndex }) => firstResultIndex === index)
								: null;

							return (
								<React.Fragment key={`${result.type}-${result.id}`}>
									{section ? (
										<li
											className={[
												'site-element-search-bar__section-label',
												index !== 0 ? 'site-element-search-bar__section-label--spaced' : '',
											].filter(Boolean).join(' ')}
											role="presentation"
										>
											{section.label}
										</li>
									) : null}
									<li>
										<SearchResultItem
											result={result}
											searchTerm={searchTerm}
											isHighlighted={index === highlightedIndex}
											itemRef={(node) => {
												itemRefs.current[index] = node;
											}}
											onHighlight={() => setHighlightedIndex(index)}
										/>
									</li>
								</React.Fragment>
							);
						}) : (
							<p className="site-element-search-bar__dropdown-no-results">{noResultsText}</p>
						)}
					</ul>

					{isSeeAllResultsShown ? (
						<div className="site-element-search-bar__see-all">
							<a
								className="site-element-search-bar__see-all-link"
								href={seeAllResultsHref}
							>
								{seeAllResultsText}
								<span className="site-element-search-bar__see-all-arrow" />
							</a>
						</div>
					) : null}
				</div>
			) : null}
		</div>
	);
}
