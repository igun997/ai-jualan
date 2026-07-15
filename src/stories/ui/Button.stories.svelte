<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from '$lib/components/ui/button';
	import { Spinner } from '$lib/components/ui/spinner';

	const { Story } = defineMeta({ title: 'UI/Button', component: Button, tags: ['autodocs'] });
</script>

<Story name="Primary"><Button>Add to cart</Button></Story>
<Story name="Secondary"><Button variant="secondary">Save for later</Button></Story>
<Story name="Outline"><Button variant="outline">Preview</Button></Story>
<Story name="Ghost"><Button variant="ghost">More details</Button></Story>
<Story name="Destructive"><Button variant="destructive">Remove</Button></Story>
<Story name="Loading"
	><Button disabled><Spinner data-icon="inline-start" />Processing</Button></Story
>
<Story name="Disabled"><Button disabled>Unavailable</Button></Story>
