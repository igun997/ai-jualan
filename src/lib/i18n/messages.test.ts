import { expect, test } from 'bun:test';

async function loadMessages(locale: 'en' | 'id') {
	return (await Bun.file(`messages/${locale}.json`).json()) as Record<string, string>;
}

test('English and Indonesian catalogs expose identical non-empty messages', async () => {
	const english = await loadMessages('en');
	const indonesian = await loadMessages('id');

	expect(Object.keys(indonesian).sort()).toEqual(Object.keys(english).sort());
	expect(Object.values(english).every((message) => message.trim().length > 0)).toBe(true);
	expect(Object.values(indonesian).every((message) => message.trim().length > 0)).toBe(true);
	expect(english.language_switcher_label).toBeDefined();
	expect(english.catalog_title).toBeDefined();
	expect(english.catalog_sort_price_asc).toBeDefined();
	expect(english.catalog_page_label).toBeDefined();
});
