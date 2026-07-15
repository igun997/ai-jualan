<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from '$lib/components/ui/button';
	import { Spinner } from '$lib/components/ui/spinner';
	const { Story } = defineMeta({ title: 'UI/Button', tags: ['autodocs'] });
</script>

<Story name="Variants"
	><div class="flex flex-wrap gap-3 p-6">
		<Button>Add to cart</Button><Button variant="secondary">Save for later</Button><Button
			variant="outline">Preview</Button
		><Button variant="ghost">More details</Button><Button variant="destructive">Remove</Button
		><Button disabled><Spinner data-icon="inline-start" />Processing</Button>
	</div></Story
>
