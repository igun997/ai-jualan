import type { Product } from '../domain';

export interface ProductFilterState {
	categoryIds: string[];
	minPrice: number;
	maxPrice: number;
	minRating: number;
	variantId?: string;
}

export function priceRangeStep(maxPrice: number) {
	return maxPrice % 100000 === 0 ? 100000 : 10000;
}

export function clampPriceRange(
	range: Pick<ProductFilterState, 'minPrice' | 'maxPrice'>,
	catalogMaxPrice: number
) {
	const ceiling = Math.max(0, catalogMaxPrice);
	const minPrice = Math.min(
		Math.max(0, Number.isFinite(range.minPrice) ? range.minPrice : 0),
		ceiling
	);
	const maxPrice = Math.min(
		Math.max(0, Number.isFinite(range.maxPrice) ? range.maxPrice : ceiling),
		ceiling
	);

	return minPrice <= maxPrice ? { minPrice, maxPrice } : { minPrice: maxPrice, maxPrice: minPrice };
}

export function filterProducts(products: Product[], filters: ProductFilterState) {
	return products.filter((product) => {
		const hasCategory =
			filters.categoryIds.length === 0 || filters.categoryIds.includes(product.categoryId);
		const hasPrice =
			product.price.amount >= filters.minPrice && product.price.amount <= filters.maxPrice;
		const hasRating = product.rating >= filters.minRating;
		const hasVariant =
			!filters.variantId || product.variants.some((variant) => variant.id === filters.variantId);
		return hasCategory && hasPrice && hasRating && hasVariant;
	});
}
