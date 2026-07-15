import { cn, descriptionIds } from '$lib/components/ui';

function assertEqual(actual: unknown, expected: unknown) {
	if (actual !== expected) {
		throw new Error(`Expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`);
	}
}

assertEqual(cn('rounded', false, null, 'bg-black', undefined), 'rounded bg-black');
assertEqual(descriptionIds('email-hint', undefined, 'email-error'), 'email-hint email-error');
assertEqual(descriptionIds(undefined), undefined);
