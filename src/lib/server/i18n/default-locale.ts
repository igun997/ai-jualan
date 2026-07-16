export const storefrontLocales = ['en', 'id'] as const;

export type StorefrontLocale = (typeof storefrontLocales)[number];

export function resolveDefaultLocale(value?: string): StorefrontLocale {
	return value?.trim() === 'id' ? 'id' : 'en';
}
