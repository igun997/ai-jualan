/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { getHomepage } from './homepage-repository';

test('returns computer-store homepage data required for server-rendered discovery', async () => {
	const homepage = await getHomepage('en');

	expect(homepage.meta.title).toContain('Svelte Shopframe');
	expect(homepage.meta.description).toContain('computer');
	expect(homepage.meta.canonicalPath).toBe('/');
	expect(homepage.meta.openGraphImage).toStartWith('https://picsum.photos/seed/');
	expect(homepage.heroSlides).toHaveLength(2);
	expect(
		homepage.heroSlides.every((slide) => slide.image.startsWith('https://picsum.photos/seed/'))
	).toBe(true);
	expect(homepage.navigation.categories).toHaveLength(8);
	expect(homepage.categories).toHaveLength(8);
	expect(homepage.categories.every((category) => category.href.startsWith('/collections/'))).toBe(
		true
	);
	expect(
		homepage.categories.every((category) =>
			category.image.startsWith('https://picsum.photos/seed/')
		)
	).toBe(true);
	expect(homepage.productRails).toHaveLength(2);
	expect(homepage.productRails.every((rail) => rail.products.length > 0)).toBe(true);
	expect(homepage.productRails[0]?.products[0]?.price.amount).toBeGreaterThan(0);
	expect(homepage.editorialStories?.[0]?.image).toStartWith('https://picsum.photos/seed/');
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
