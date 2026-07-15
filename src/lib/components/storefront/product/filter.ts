import type { Product } from '../domain';

export interface ProductFilterState {
	categoryId?: string;
	minPrice: number;
	maxPrice: number;
	minRating: number;
	variantId?: string;
}

export function filterProducts(products: Product[], filters: ProductFilterState) {
	return products.filter((product) => {
		const hasCategory = !filters.categoryId || product.categoryId === filters.categoryId;
		const hasPrice =
			product.price.amount >= filters.minPrice && product.price.amount <= filters.maxPrice;
		const hasRating = product.rating >= filters.minRating;
		const hasVariant =
			!filters.variantId || product.variants.some((variant) => variant.id === filters.variantId);
		return hasCategory && hasPrice && hasRating && hasVariant;
	});
}
