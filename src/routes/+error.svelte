<script lang="ts">
	import { page } from '$app/state';
	import StorefrontPageShell from '$lib/components/storefront/layout/StorefrontPageShell.svelte';

	let title = $derived(
		page.status === 404 ? 'This page is not here.' : 'We could not open this page.'
	);
	let description = $derived(
		page.status === 404
			? 'The address may have changed, or the item is no longer available.'
			: 'Return to the storefront and continue browsing considered products.'
	);
</script>

<svelte:head>
	<title>{page.status} | AI Jualan</title>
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
			href="/">Return home</a
		>
	</section>
</StorefrontPageShell>
