<script lang="ts">
	import { Button } from '$lib/components/ui/button';

	interface Props {
		page: number;
		pageCount: number;
		label: string;
		previousLabel: string;
		nextLabel: string;
		hrefForPage: (page: number) => string;
	}

	let { page, pageCount, label, previousLabel, nextLabel, hrefForPage }: Props = $props();
</script>

{#if pageCount > 1}
	<nav aria-label={label} class="flex items-center justify-center gap-3">
		<Button href={hrefForPage(page - 1)} variant="outline" disabled={page === 1}
			>{previousLabel}</Button
		>
		<span class="text-sm text-muted-foreground">{page} / {pageCount}</span>
		<Button href={hrefForPage(page + 1)} variant="outline" disabled={page === pageCount}
			>{nextLabel}</Button
		>
	</nav>
{/if}
