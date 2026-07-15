export interface NavLink {
	label: string;
	href: string;
}
export interface MegaMenuGroup {
	label: string;
	links: NavLink[];
}
export interface ProductSearchResult {
	id: string;
	name: string;
	price: string;
	image: string;
	href: string;
}
export interface BrandSearchResult {
	id: string;
	name: string;
	href: string;
}
export interface SearchResults {
	brands: BrandSearchResult[];
	products: ProductSearchResult[];
}
