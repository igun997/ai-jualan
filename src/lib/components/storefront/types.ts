export interface NavLink {
	label: string;
	href: string;
}
export interface MegaMenuGroup {
	label: string;
	links: NavLink[];
}

export interface StorefrontPromise {
	id: string;
	title: string;
	description: string;
}

export interface StorefrontFooterData {
	ariaLabel: string;
	promisesLabel: string;
	legalLabel: string;
	promises: StorefrontPromise[];
	linkGroups: MegaMenuGroup[];
	paymentLabels: string[];
	support: {
		title: string;
		description: string;
	};
	contact: NavLink;
	legalLinks: NavLink[];
	copyright: string;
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
