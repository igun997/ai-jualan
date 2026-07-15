<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Spinner } from '$lib/components/ui/spinner';

	const { Story } = defineMeta({ title: 'UI/Spinner', component: Spinner, tags: ['autodocs'] });
</script>

<Story name="Default"><Spinner /></Story>
<Story name="Button"
	><div class="inline-flex items-center gap-2"><Spinner />Updating cart…</div></Story
>
