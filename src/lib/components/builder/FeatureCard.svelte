<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import { cn } from '$lib/utils';

	interface Props {
		title?: string;
		description?: string;
		image?: string;
		imageAlt?: string;
		class?: string;
	}

	let {
		title = 'Feature title',
		description = '',
		image = '',
		imageAlt = '',
		class: className
	}: Props = $props();
</script>

<Card.Root
	class={cn(
		'group/fc overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
		className
	)}
>
	{#if image}
		<img
			class="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover/fc:scale-105"
			src={image}
			alt={imageAlt}
			loading="lazy"
		/>
	{/if}
	<Card.Header>
		<Card.Title>{title}</Card.Title>
		{#if description}
			<Card.Description>{description}</Card.Description>
		{/if}
	</Card.Header>
</Card.Root>
