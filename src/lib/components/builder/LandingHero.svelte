<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';
	import { reveal, revealStagger } from './motion';

	interface Props {
		overline?: string;
		title?: string;
		description?: string;
		ctaLabel?: string;
		ctaHref?: string;
		image?: string;
		imageAlt?: string;
		reversed?: boolean;
		class?: string;
	}

	let {
		overline = '',
		title = 'Headline goes here',
		description = '',
		ctaLabel = '',
		ctaHref = '#',
		image = '',
		imageAlt = '',
		reversed = false,
		class: className
	}: Props = $props();
</script>

<section
	class={cn(
		'relative mx-auto grid w-full max-w-7xl items-stretch gap-8 overflow-hidden px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8',
		reversed && 'lg:[&>*:nth-child(2)]:order-first',
		className
	)}
>
	<!-- Ambient gradient glow -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-primary/20 blur-3xl motion-safe:animate-pulse"
	></div>

	<div class="grid max-w-xl gap-5" use:revealStagger={{ each: 0.09, distance: 28 }}>
		{#if overline}
			<p
				class="w-fit rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase"
			>
				{overline}
			</p>
		{/if}
		<h1 class="font-heading text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
			{title}
		</h1>
		{#if description}
			<p class="max-w-prose text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
		{/if}
		{#if ctaLabel}
			<div class="flex flex-wrap gap-3 pt-1">
				<Button href={ctaHref} size="lg" class="group/cta w-fit">{ctaLabel}</Button>
			</div>
		{/if}
	</div>

	{#if image}
		<div
			class="group/hero relative min-h-64 lg:min-h-full"
			use:reveal={{ direction: reversed ? 'left' : 'right', distance: 40, duration: 0.8 }}
		>
			<img
				class="h-full max-h-[32rem] min-h-64 w-full rounded-3xl bg-muted object-cover shadow-2xl ring-1 ring-border transition-transform duration-700 ease-out group-hover/hero:scale-[1.02] lg:max-h-none"
				src={image}
				alt={imageAlt}
				width="800"
				height="600"
				loading="eager"
			/>
		</div>
	{/if}
</section>
