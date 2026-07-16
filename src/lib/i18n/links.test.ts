import { expect, test } from 'bun:test';
import { localizeInternalHref } from './links';

test('localizes internal storefront URLs without losing query or hash', () => {
	expect(localizeInternalHref('/collections/travel?sort=latest#grid', 'id')).toBe(
		'/id/collections/travel?sort=latest#grid'
	);
	expect(localizeInternalHref('/collections/travel?sort=latest#grid', 'en')).toBe(
		'/collections/travel?sort=latest#grid'
	);
});

test('keeps external URLs and non-navigation protocols unchanged', () => {
	expect(localizeInternalHref('https://example.com/product', 'id')).toBe(
		'https://example.com/product'
	);
	expect(localizeInternalHref('mailto:help@example.com', 'id')).toBe('mailto:help@example.com');
	expect(localizeInternalHref('#details', 'id')).toBe('#details');
});
