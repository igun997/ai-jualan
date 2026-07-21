<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';
	import { reveal } from './motion';

	interface Props {
		title?: string;
		description?: string;
		ctaLabel?: string;
		ctaHref?: string;
		tone?: 'primary' | 'secondary';
		class?: string;
	}

	let {
		title = 'Ready to get started?',
		description = '',
		ctaLabel = 'Get started',
		ctaHref = '#',
		tone = 'primary',
		class: className
	}: Props = $props();
</script>

<div class={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}>
	<section
		use:reveal={{ direction: 'up', distance: 32, duration: 0.7 }}
		class={cn(
			'relative grid gap-5 overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-10 sm:py-16',
			tone === 'primary'
				? 'bg-primary text-primary-foreground'
				: 'bg-secondary text-secondary-foreground'
		)}
	>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute -top-16 -left-16 size-48 rounded-full bg-white/10 blur-3xl"
		></div>
		<h2 class="font-heading text-2xl leading-tight text-balance sm:text-3xl">{title}</h2>
		{#if description}
			<p class="mx-auto max-w-prose text-base leading-7 opacity-90">{description}</p>
		{/if}
		{#if ctaLabel}
			<Button
				href={ctaHref}
				variant={tone === 'primary' ? 'secondary' : 'default'}
				class="mx-auto w-fit"
			>
				{ctaLabel}
			</Button>
		{/if}
	</section>
</div>
