<script lang="ts">
	import { page } from '$app/state';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import StorefrontPageShell from '$lib/components/storefront/layout/StorefrontPageShell.svelte';
	import { localizeInternalHref } from '$lib/i18n/links';

	let locale = $derived(getLocale());
	let title = $derived(
		page.status === 404 ? m.error_not_found_title() : m.error_unavailable_title()
	);
	let description = $derived(
		page.status === 404 ? m.error_not_found_description() : m.error_unavailable_description()
	);
</script>

<svelte:head>
	<title>{page.status} | Svelte Shopframe</title>
	<meta name="robots" content={page.status === 404 ? 'noindex' : 'noindex, nofollow'} />
</svelte:head>

<StorefrontPageShell as="main" layout="contained" class="grid min-h-dvh place-items-center py-16">
	<section class="grid max-w-md gap-4 text-center" aria-labelledby="error-title">
		<p class="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
			{page.status}
		</p>
		<h1 id="error-title" class="font-heading text-3xl">{title}</h1>
		<p class="text-muted-foreground">{description}</p>
		<a
			class="justify-self-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
			href={localizeInternalHref('/', locale)}>{m.error_return_home()}</a
		>
	</section>
</StorefrontPageShell>
