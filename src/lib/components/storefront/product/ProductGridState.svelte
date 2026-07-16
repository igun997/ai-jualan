<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import * as Empty from '$lib/components/ui/empty';
	import { Skeleton } from '$lib/components/ui/skeleton';
	import { m } from '$lib/paraglide/messages';

	interface Props {
		state: 'loading' | 'empty' | 'error';
		onClear?: () => void;
		onRetry?: () => void;
	}
	let { state, onClear, onRetry }: Props = $props();
</script>

{#if state === 'loading'}
	<div
		class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
		aria-busy="true"
		aria-label={m.spinner_loading()}
	>
		{#each Array(6)}
			<div class="grid gap-3" aria-hidden="true">
				<Skeleton class="aspect-[4/5] w-full" />
				<Skeleton class="h-4 w-2/5" />
				<Skeleton class="h-5 w-4/5" />
				<Skeleton class="h-4 w-1/3" />
			</div>
		{/each}
	</div>
{:else}
	<Empty.Root>
		<Empty.Header>
			<Empty.Title
				>{state === 'empty' ? m.catalog_empty_title() : m.catalog_error_title()}</Empty.Title
			>
			<Empty.Description
				>{state === 'empty'
					? m.catalog_empty_description()
					: m.catalog_error_description()}</Empty.Description
			>
		</Empty.Header>
		<Empty.Content>
			{#if state === 'empty'}
				<Button variant="outline" onclick={onClear}>{m.catalog_clear_filters()}</Button>
			{:else}
				<Button onclick={onRetry}>{m.catalog_retry()}</Button>
			{/if}
		</Empty.Content>
	</Empty.Root>
{/if}
