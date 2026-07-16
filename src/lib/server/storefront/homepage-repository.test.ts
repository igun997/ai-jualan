/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { getHomepage } from './homepage-repository';

test('returns homepage data required for server-rendered discovery', async () => {
	const homepage = await getHomepage('en');

	expect(homepage.meta.title).toContain('Svelte Shopframe');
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

test('returns Indonesian copy while preserving canonical product data', async () => {
	const english = await getHomepage('en');
	const indonesian = await getHomepage('id');

	expect(indonesian.meta.title).not.toBe(english.meta.title);
	expect(indonesian.meta.description).not.toBe(english.meta.description);
	expect(indonesian.heroSlides[0]?.title).not.toBe(english.heroSlides[0]?.title);
	expect(indonesian.categoryTitle).not.toBe(english.categoryTitle);
	expect(indonesian.newsletter?.successMessage).not.toBe(english.newsletter?.successMessage);
	expect(indonesian.productRails[0]?.products[0]?.id).toBe(
		english.productRails[0]?.products[0]?.id
	);
	expect(indonesian.productRails[0]?.products[0]?.images).toEqual(
		english.productRails[0]?.products[0]?.images
	);
});
