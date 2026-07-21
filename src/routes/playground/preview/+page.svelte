<script lang="ts">
	import { PageRenderer } from 'svelte-page-builder/runtime';
	import type { BuilderDocument } from 'svelte-page-builder';
	import { builderConfig } from '$lib/page-builder/config';
	import { defaultPage } from '$lib/page-builder/default-page';

	const STORAGE_KEY = 'page-builder:document';

	let document = $state<BuilderDocument>(structuredClone(defaultPage));

	$effect(() => {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved) {
			try {
				document = JSON.parse(saved) as BuilderDocument;
			} catch {
				document = structuredClone(defaultPage);
			}
		}
	});
</script>

<svelte:head>
	<title>Page Builder Preview</title>
</svelte:head>

<div class="flex items-center gap-3 border-b border-border bg-background px-4 py-3">
	<a class="text-sm underline" href="/playground">← Back to editor</a>
	<span class="text-sm text-muted-foreground">Rendered from saved document</span>
</div>

<PageRenderer config={builderConfig} {document} />
