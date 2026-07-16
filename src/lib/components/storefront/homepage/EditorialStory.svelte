<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { getLocale } from '$lib/paraglide/runtime';
	import { localizeInternalHref } from '$lib/i18n/links';
	import { cn } from '$lib/utils';
	import type { EditorialStoryData } from './types';

	interface Props {
		story: EditorialStoryData;
		onSelect?: (story: EditorialStoryData) => void;
	}

	let { story, onSelect }: Props = $props();
	let locale = $derived(getLocale());
</script>

<article
	class={cn(
		'grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10',
		story.reversed && 'lg:[&>*:first-child]:order-2'
	)}
>
	<img
		class="aspect-[4/3] w-full rounded-2xl object-cover"
		src={story.image}
		alt={story.imageAlt}
		loading="lazy"
	/>
	<div class="grid max-w-xl gap-5">
		<p class="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
			{story.overline}
		</p>
		<h2 class="font-heading text-3xl leading-tight sm:text-4xl">{story.title}</h2>
		<p class="max-w-prose text-base leading-7 text-muted-foreground">{story.description}</p>
		<Button
			href={localizeInternalHref(story.href, locale)}
			class="w-fit"
			onclick={() => onSelect?.(story)}>{story.cta}</Button
		>
	</div>
</article>
