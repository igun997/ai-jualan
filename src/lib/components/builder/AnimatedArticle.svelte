<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';
	import { reveal, revealStagger } from './motion';

	interface Props {
		overline?: string;
		title?: string;
		body?: string;
		image?: string;
		imageAlt?: string;
		ctaLabel?: string;
		ctaHref?: string;
		reversed?: boolean;
		class?: string;
	}

	let {
		overline = '',
		title = 'A story worth telling',
		body = '',
		image = 'https://picsum.photos/seed/article/800/600',
		imageAlt = '',
		ctaLabel = '',
		ctaHref = '#',
		reversed = false,
		class: className
	}: Props = $props();
</script>

<article
	class={cn(
		'mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8',
		reversed && 'lg:[&>*:first-child]:order-2',
		className
	)}
>
	<div
		class="group/article overflow-hidden rounded-3xl"
		use:reveal={{ direction: reversed ? 'right' : 'left', distance: 40, duration: 0.8 }}
	>
		<img
			class="aspect-[4/3] w-full object-cover shadow-xl ring-1 ring-border transition-transform duration-700 ease-out group-hover/article:scale-105"
			src={image}
			alt={imageAlt}
			loading="lazy"
		/>
	</div>
	<div class="grid max-w-xl gap-4" use:revealStagger={{ each: 0.08, distance: 24 }}>
		{#if overline}
			<p class="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
				{overline}
			</p>
		{/if}
		<h2 class="font-heading text-3xl leading-tight text-balance sm:text-4xl">{title}</h2>
		{#if body}
			<p class="max-w-prose text-base leading-7 text-muted-foreground">{body}</p>
		{/if}
		{#if ctaLabel}
			<Button href={ctaHref} variant="outline" class="w-fit">{ctaLabel}</Button>
		{/if}
	</div>
</article>
