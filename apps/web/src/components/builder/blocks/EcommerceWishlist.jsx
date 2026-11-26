import React, { useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';

const KEY = 'pb-wishlist-items';
const listeners = new Set();

function read() {
	if (typeof window === 'undefined') return [];
	try {
		const parsed = JSON.parse(window.localStorage.getItem(KEY) || '[]');
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}

let items = read();

function commit(next) {
	items = next;
	try {
		window.localStorage.setItem(KEY, JSON.stringify(items));
	} catch {
		// private mode / quota: ignore
	}
	listeners.forEach((l) => l());
}

function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

if (typeof window !== 'undefined') {
	// keep other tabs in sync
	window.addEventListener('storage', (e) => {
		if (e.key === KEY) {
			items = read();
			listeners.forEach((l) => l());
		}
	});
}

export function useWishlist() {
	const list = useSyncExternalStore(subscribe, () => items, () => []);
	return {
		items: list,
		count: list.length,
		has: (id) => list.some((i) => i.id === id),
		remove: (id) => commit(list.filter((i) => i.id !== id)),
		toggle: (product) =>
			commit(
				list.some((i) => i.id === product.id)
					? list.filter((i) => i.id !== product.id)
					: [...list, product],
			),
	};
}

const HEART_PATH =
	'M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5.5 6.2 5.5c1.9 0 3.2 1 3.8 2.1.6-1.1 1.9-2.1 3.8-2.1 3.2 0 5 3.1 3.7 6.3C19.5 16.4 12 21 12 21z';

function Heart({ filled, size = 22 }) {
	return (
		<svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
			<path
				d={HEART_PATH}
				fill={filled ? '#6b2737' : 'none'}
				stroke="#6b2737"
				strokeWidth="1.8"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

/** Heart on a product card. product = { id, title, image, href, price } */
export function WishlistButton({ product }) {
	const { has, toggle } = useWishlist();
	const active = has(product.id);

	return (
		<button
			type="button"
			aria-pressed={active}
			aria-label={active ? 'Remove from wishlist' : 'Save to wishlist'}
			title={active ? 'Remove from wishlist' : 'Save to wishlist'}
			onClick={(e) => {
				// the card is a link: don't navigate when the heart is clicked
				e.preventDefault();
				e.stopPropagation();
				toggle(product);
			}}
			style={{
				position: 'absolute',
				top: 10,
				right: 10,
				zIndex: 2,
				width: 38,
				height: 38,
				borderRadius: '50%',
				border: 'none',
				background: 'rgba(255,255,255,0.92)',
				display: 'grid',
				placeItems: 'center',
				cursor: 'pointer',
				boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
			}}
		>
			<Heart filled={active} />
		</button>
	);
}

/** Heart icon with count + drawer, for the header */
export function HeaderWishlistButton() {
	const { items: list, count, remove } = useWishlist();
	const [open, setOpen] = useState(false);

	return (
		<>
			<button
				type="button"
				title="Wishlist"
				aria-label="Wishlist"
				onClick={() => setOpen((v) => !v)}
				style={{
					position: 'relative',
					background: 'none',
					border: 'none',
					cursor: 'pointer',
					padding: 4,
					marginRight: 8,
					color: 'inherit',
				}}
			>
				<Heart filled={count > 0} size={24} />
				{count > 0 ? (
					<span
						style={{
							position: 'absolute',
							top: -4,
							right: -6,
							minWidth: 16,
							height: 16,
							borderRadius: 8,
							background: '#6b2737',
							color: '#fff',
							fontSize: 10,
							display: 'grid',
							placeItems: 'center',
						}}
					>
						{count}
					</span>
				) : null}
			</button>

			{open && typeof document !== 'undefined'
				? createPortal(
					<aside
						role="dialog"
						aria-label="Wishlist"
						style={{
							position: 'fixed',
							top: 0,
							right: 0,
							bottom: 0,
							width: 'min(380px, 100vw)',
							background: '#faf5ee',
							boxShadow: '-4px 0 24px rgba(0,0,0,0.18)',
							zIndex: 10000,
							padding: 20,
							overflowY: 'auto',
						}}
					>
						<header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
							<strong>Wishlist ({count})</strong>
							<button type="button" onClick={() => setOpen(false)}>Close</button>
						</header>

						{list.length === 0 ? <p>Your wishlist is empty.</p> : null}

						<ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 12 }}>
							{list.map((p) => (
								<li key={p.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
									{p.image ? (
										<img src={p.image} alt="" style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 6 }} />
									) : null}
									<div style={{ flex: 1 }}>
										<Link to={p.href || '/'} onClick={() => setOpen(false)}>{p.title}</Link>
										{p.price ? <div style={{ fontSize: 13 }}>{p.price}</div> : null}
									</div>
									<button type="button" onClick={() => remove(p.id)}>Remove</button>
								</li>
							))}
						</ul>
					</aside>,
					document.body,
				)
				: null}
		</>
	);
}