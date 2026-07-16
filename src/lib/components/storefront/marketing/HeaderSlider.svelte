<script lang="ts">
	import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { localizeInternalHref } from '$lib/i18n/links';
	import MotionTypography from './MotionTypography.svelte';
	export interface HeaderSlide {
		id: string;
		overline: string;
		title: string;
		description: string;
		image: string;
		href: string;
		cta: string;
	}
	interface Props {
		slides?: HeaderSlide[];
		onSelect?: (slide: HeaderSlide) => void;
	}
	let { slides = [], onSelect }: Props = $props();
	let index = $state(0);
	let slide = $derived(slides[index]);
	let locale = $derived(getLocale());
	function move(direction: 1 | -1) {
		if (slides.length) index = (index + direction + slides.length) % slides.length;
	}
</script>

{#if slide}<section
		class="relative isolate min-h-[32rem] overflow-hidden rounded-3xl bg-foreground text-background"
	>
		<img
			src={slide.image}
			alt=""
			class="absolute inset-0 -z-10 size-full object-cover opacity-65"
		/>
		<div class="absolute inset-0 -z-10 bg-foreground/45"></div>
		<div class="flex min-h-[32rem] max-w-xl flex-col justify-end gap-5 p-6 sm:p-10">
			<p class="text-xs uppercase tracking-[0.16em]">{slide.overline}</p>
			<MotionTypography
				text={slide.title}
				class="font-heading text-4xl leading-tight sm:text-6xl"
			/>
			<p class="max-w-md text-base text-background/80">{slide.description}</p>
			<a
				href={localizeInternalHref(slide.href, locale)}
				onclick={() => onSelect?.(slide)}
				class="w-fit rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground"
				>{slide.cta}</a
			>
		</div>
		<div class="absolute right-6 top-6 flex gap-2 sm:top-auto sm:bottom-6">
			<Button
				aria-label={m.previous_slide()}
				size="icon-sm"
				variant="secondary"
				onclick={() => move(-1)}><HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden="true" /></Button
			><Button
				aria-label={m.next_slide()}
				size="icon-sm"
				variant="secondary"
				onclick={() => move(1)}><HugeiconsIcon icon={ArrowRight01Icon} aria-hidden="true" /></Button
			>
		</div>
	</section>{/if}
