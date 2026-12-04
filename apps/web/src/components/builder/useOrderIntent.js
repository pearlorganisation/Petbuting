import { useSearchParams } from 'react-router-dom';

// How a customer arrived at a personalisation flow:
//   "cart"  — they pressed "Add to Cart" on a shop card. The item is only added
//             to the cart once personalisation is complete, then they go back to
//             the shop with the cart drawer open to keep browsing.
//   "order" — (default) "Personalise & Order". Once personalisation is complete
//             the item is added to the cart and the confirmation screen with
//             "Proceed to Checkout" is shown.
export function useOrderIntent() {
	const [searchParams] = useSearchParams();
	return searchParams.get('intent') === 'cart' ? 'cart' : 'order';
}

export function withIntent(href, intent) {
	const sep = href.includes('?') ? '&' : '?';
	return `${href}${sep}intent=${intent}`;
}
