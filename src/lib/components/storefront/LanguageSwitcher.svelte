<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import type { StorefrontLocale } from '$lib/server/i18n/default-locale';
	import { localePreferenceHref, localizeInternalHref } from '$lib/i18n/links';
	import { cn } from '$lib/utils';

	interface Props {
		currentPath?: string;
		currentLocale?: StorefrontLocale;
		class?: string;
	}

	let { currentPath = '/', currentLocale = 'en', class: className }: Props = $props();

	const languages: Array<{ locale: StorefrontLocale; abbreviation: string; label: string }> = [
		{ locale: 'en', abbreviation: 'EN', label: m.language_english() },
		{ locale: 'id', abbreviation: 'ID', label: m.language_indonesian() }
	];
</script>

<nav aria-label={m.language_switcher_label()} class={cn('flex items-center gap-1', className)}>
	{#each languages as language (language.locale)}
		<a
			href={localePreferenceHref(
				localizeInternalHref(currentPath, language.locale),
				language.locale
			)}
			data-sveltekit-reload
			aria-current={currentLocale === language.locale ? 'page' : undefined}
			aria-label={language.label}
			class={cn(
				'rounded-full px-2 py-1 text-xs font-semibold tracking-wide transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
				currentLocale === language.locale && 'bg-muted text-foreground'
			)}
		>
			{language.abbreviation}
		</a>
	{/each}
</nav>
