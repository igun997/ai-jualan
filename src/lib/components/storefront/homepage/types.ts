import type { Product } from '../domain';
import type { MegaMenuGroup, NavLink, StorefrontFooterData } from '../types';

export interface HomepageMeta {
	title: string;
	description: string;
	canonicalPath: string;
	openGraphImage: string;
}

export interface HomepageHeroSlide {
	id: string;
	overline: string;
	title: string;
	description: string;
	image: string;
	href: string;
	cta: string;
}

export interface HomepageCategory extends NavLink {
	image: string;
	imageAlt: string;
}

export interface ProductRailData {
	id: string;
	title: string;
	products: Product[];
}

export interface EditorialStoryData {
	id: string;
	overline: string;
	title: string;
	description: string;
	image: string;
	imageAlt: string;
	href: string;
	cta: string;
	reversed?: boolean;
}

export type ServicePromiseIcon = 'delivery' | 'returns' | 'support';

export interface ServicePromise {
	id: string;
	icon: ServicePromiseIcon;
	title: string;
	description: string;
}

export interface NewsletterData {
	title: string;
	description: string;
	placeholder: string;
	invalidEmailMessage: string;
	submitLabel: string;
	successMessage: string;
}

export interface HomepageNavigation {
	logo: NavLink;
	categories: MegaMenuGroup[];
	mobileItems: NavLink[];
	helpItems: NavLink[];
	accountHref: string;
	searchHref: string;
}

export interface HomepageData {
	meta: HomepageMeta;
	navigation: HomepageNavigation;
	heroSlides: HomepageHeroSlide[];
	promo?: NavLink;
	categoryTitle: string;
	categories: HomepageCategory[];
	productRails: ProductRailData[];
	editorialStories?: EditorialStoryData[];
	servicePromises?: ServicePromise[];
	newsletter?: NewsletterData;
	footer: StorefrontFooterData;
}
