export const DEFAULT_MAX_PRODUCTS_TO_FETCH = 15;
export const PRODUCT_TYPE_SUBSCRIPTION = 'subscription';

/**
 * Shape a product from `searchProducts()` for the shared search result list.
 *
 * Pricing and availability are already resolved by the ecommerce API and
 * normalised by the generated EcommerceApi, so nothing is re-derived here.
 */
export function toProductSearchItem(product) {
	const price = product.price_formatted || '';

	return {
		id: product.id,
		thumbnail: product.image || '',
		title: product.title || '',
		href: `/product-redirect/${product.id}`,
		price: price && product.is_price_range ? `From ${price}` : price,
		oldPrice: product.list_price_formatted || null,
		isInStock: product.purchasable !== false,
		type: 'products',
	};
}
