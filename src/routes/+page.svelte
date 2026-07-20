<script lang="ts">
	import StorefrontNav from '$lib/components/storefront/StorefrontNav.svelte';
	import HomepageComposition from '$lib/components/storefront/homepage/HomepageComposition.svelte';
	import { localizeHref } from '$lib/paraglide/runtime';
	import { cartActions } from '$lib/stores/cart';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const jsonLdOpen = '<script type="application/ld+json">';
	const jsonLdClose = '</scr' + 'ipt>';

	let canonicalOrigin = $derived(new URL(data.canonicalUrl).origin);
	let englishUrl = $derived(
		new URL(
			localizeHref(data.homepage.meta.canonicalPath, { locale: 'en' }),
			canonicalOrigin
		).toString()
	);
	let indonesianUrl = $derived(
		new URL(
			localizeHref(data.homepage.meta.canonicalPath, { locale: 'id' }),
			canonicalOrigin
		).toString()
	);
	let structuredData = $derived(
		`${jsonLdOpen}${JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: 'Svelte Shopframe',
			url: data.canonicalUrl,
			description: data.homepage.meta.description
		}).replace(/</g, '\\u003c')}${jsonLdClose}`
	);
</script>

<svelte:head>
	<title>{data.homepage.meta.title}</title>
	<meta name="description" content={data.homepage.meta.description} />
	<link rel="canonical" href={data.canonicalUrl} />
	<link rel="alternate" hreflang="en" href={englishUrl} />
	<link rel="alternate" hreflang="id" href={indonesianUrl} />
	<link rel="alternate" hreflang="x-default" href={englishUrl} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={data.homepage.meta.title} />
	<meta property="og:description" content={data.homepage.meta.description} />
	<meta property="og:url" content={data.canonicalUrl} />
	<meta property="og:image" content={data.homepage.meta.openGraphImage} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={data.homepage.meta.title} />
	<meta name="twitter:description" content={data.homepage.meta.description} />
	<meta name="twitter:image" content={data.homepage.meta.openGraphImage} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html structuredData}
</svelte:head>

<StorefrontNav
	logo={data.homepage.navigation.logo}
	categories={data.homepage.navigation.categories}
	mobileItems={data.homepage.navigation.mobileItems}
	helpItems={data.homepage.navigation.helpItems}
	accountHref={data.homepage.navigation.accountHref}
	searchHref={data.homepage.navigation.searchHref}
	locale={data.locale}
/>
<HomepageComposition
	homepage={data.homepage}
	productHref={(product) => `/products/${product.slug}`}
	onAddToCart={(product) =>
		cartActions.add({
			product,
			variantId: product.variants.find((variant) => variant.available)?.id
		})}
/>
