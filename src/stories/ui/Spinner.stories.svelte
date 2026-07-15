<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Spinner } from '$lib/components/ui/spinner';
	const { Story } = defineMeta({ title: 'UI/Spinner', tags: ['autodocs'] });
</script>

<Story name="Loading"
	><div class="flex items-center gap-3 p-6">
		<Spinner /><span class="text-sm text-muted-foreground">Updating cart…</span>
	</div></Story
>
