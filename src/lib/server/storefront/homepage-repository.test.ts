/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { getHomepage } from './homepage-repository';

test('returns homepage data required for server-rendered discovery', async () => {
	const homepage = await getHomepage();

	expect(homepage.meta.title).toContain('AI Jualan');
	expect(homepage.meta.description.length).toBeGreaterThan(0);
	expect(homepage.meta.canonicalPath).toBe('/');
	expect(homepage.heroSlides.length).toBeGreaterThan(0);
	expect(homepage.categories.every((category) => category.href.startsWith('/'))).toBe(true);
	expect(homepage.categoryTitle.length).toBeGreaterThan(0);
	expect(homepage.productRails.some((rail) => rail.products.length > 0)).toBe(true);
	expect(homepage.productRails[0]?.products[0]?.images[0]).toBeTruthy();
	expect(homepage.productRails[0]?.products[0]?.price.amount).toBeGreaterThan(0);
	expect(homepage.newsletter?.invalidEmailMessage.length).toBeGreaterThan(0);
});
