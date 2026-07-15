/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { cn } from './utils';

test('cn merges Tailwind conflicts', () => {
	expect(cn('px-2', false, 'px-4')).toBe('px-4');
});
