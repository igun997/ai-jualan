import { expect, test } from 'bun:test';
import { resolveDefaultLocale } from './default-locale';

test('uses English for an absent or unsupported default locale', () => {
	expect(resolveDefaultLocale()).toBe('en');
	expect(resolveDefaultLocale('fr')).toBe('en');
	expect(resolveDefaultLocale('  ')).toBe('en');
});

test('accepts Indonesian as root default locale', () => {
	expect(resolveDefaultLocale('id')).toBe('id');
});
