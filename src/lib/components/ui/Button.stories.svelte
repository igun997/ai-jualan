<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { ArrowRight, ShoppingBag } from 'lucide-svelte';
	import Button from './Button.svelte';

	const { Story } = defineMeta({
		title: 'UI/Button',
		component: Button,
		tags: ['autodocs']
	});
</script>

{#snippet bag()}
	<ShoppingBag />
{/snippet}

{#snippet arrow()}
	<ArrowRight />
{/snippet}

<Story name="Variants">
	<div class="flex flex-wrap gap-3 p-6">
		<Button>Primary</Button>
		<Button variant="secondary">Secondary</Button>
		<Button variant="outline">Outline</Button>
		<Button variant="ghost">Ghost</Button>
		<Button variant="danger">Delete</Button>
	</div>
</Story>

<Story name="States">
	<div class="flex flex-wrap items-center gap-3 p-6">
		<Button leading={bag}>Add to cart</Button>
		<Button trailing={arrow} variant="outline">Continue</Button>
		<Button loading>Processing</Button>
		<Button disabled>Unavailable</Button>
		<Button aria-label="Open cart" class="w-10 px-0" leading={bag} />
	</div>
</Story>

<Story name="Sizes">
	<div class="flex flex-wrap items-center gap-3 p-6">
		<Button size="sm">Small</Button>
		<Button size="md">Medium</Button>
		<Button size="lg">Large</Button>
	</div>
</Story>
