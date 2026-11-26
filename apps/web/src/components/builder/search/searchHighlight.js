const WHITESPACE_RE = /\s+/;
const REGEXP_METACHARACTER_RE = /[$()*+.?[\\\]^{|}]/g;

/** Characters of context kept before the match, so it still lands within the first few words. */
const LEAD_IN_LENGTH = 12;
/** The excerpt renders on a clamped line, so anything past this can never become visible. */
const MAX_EXCERPT_LENGTH = 160;
const ELLIPSIS = '…';

const escapeRegExp = (value) => value.replace(REGEXP_METACHARACTER_RE, '\\$&');

function getSearchTokens(searchTerm) {
	return String(searchTerm || '').trim().split(WHITESPACE_RE).filter(Boolean);
}

/**
 * Split `text` into alternating plain and matched segments.
 *
 * React escapes every segment on render, so the matched segments can be wrapped
 * in `<mark>` as real elements rather than an HTML string.
 */
export function splitOnSearchTerm(text, searchTerm) {
	const value = String(text || '');
	const tokens = getSearchTokens(searchTerm);

	if (!tokens.length || !value) {
		return [{ text: value, isMatch: false }];
	}

	// Longest token first so overlapping terms (`pr pro`) mark the longer match.
	const pattern = tokens
		.slice()
		.sort((tokenA, tokenB) => tokenB.length - tokenA.length)
		.map(escapeRegExp)
		.join('|');

	// The capturing group makes `String.split` interleave matches at odd indexes, so the
	// empty segments a leading or trailing match produces are dropped only after mapping.
	return value
		.split(new RegExp(`(${pattern})`, 'gi'))
		.map((segment, index) => ({
			text: segment,
			isMatch: index % 2 === 1,
		}))
		.filter(({ text }) => text !== '');
}

function getWordStart(text, index) {
	let boundary = index;

	while (boundary > 0 && !/\s/.test(text[boundary - 1])) {
		boundary -= 1;
	}

	return boundary;
}

/**
 * Slide a short window of the indexed text so the first match sits near its start.
 *
 * Returns plain text; `splitOnSearchTerm` then marks the matches inside it.
 */
export function getSearchResultExcerpt(text, searchTerm) {
	const value = String(text || '');

	if (!value) {
		return '';
	}

	const tokens = getSearchTokens(searchTerm);
	const lowerValue = value.toLowerCase();
	const matchIndex = tokens.reduce((earliest, token) => {
		const index = lowerValue.indexOf(token.toLowerCase());

		if (index === -1) {
			return earliest;
		}

		return earliest === -1 ? index : Math.min(earliest, index);
	}, -1);

	const start = matchIndex > LEAD_IN_LENGTH ? getWordStart(value, matchIndex - LEAD_IN_LENGTH) : 0;
	const end = start + MAX_EXCERPT_LENGTH;

	if (end >= value.length) {
		const tail = value.slice(start).trim();

		return start > 0 ? `${ELLIPSIS}${tail}` : tail;
	}

	// A window holding no whitespace walks back to `start` itself, so cut mid-token rather than blank.
	const wordEnd = getWordStart(value, end);
	const windowed = value.slice(start, wordEnd > start ? wordEnd : end).trim();

	return `${start > 0 ? ELLIPSIS : ''}${windowed}${ELLIPSIS}`;
}
