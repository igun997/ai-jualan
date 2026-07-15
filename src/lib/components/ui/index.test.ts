/// <reference types="bun" />

import { describe, expect, test } from 'bun:test';

import { cn, descriptionIds } from './index';

describe('ui utilities', () => {
	test('joins truthy class names', () => {
		expect(cn('rounded', false, null, 'bg-black', undefined)).toBe('rounded bg-black');
	});

	test('joins defined description IDs', () => {
		expect(descriptionIds('email-hint', undefined, 'email-error')).toBe('email-hint email-error');
	});

	test('returns undefined when no description IDs exist', () => {
		expect(descriptionIds(undefined)).toBeUndefined();
	});
});
