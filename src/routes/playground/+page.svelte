<script lang="ts">
	import { PageBuilder, type BuilderDocument, type SavePayload } from 'svelte-page-builder';
	import 'svelte-page-builder/styles.css';
	import { builderConfig } from '$lib/page-builder/config';
	import { defaultPage } from '$lib/page-builder/default-page';

	const STORAGE_KEY = 'page-builder:document';

	// Editor is client-only; hydrate the initial document from localStorage
	// (falling back to the default starter page) inside $effect.
	let document = $state<BuilderDocument>(structuredClone(defaultPage));
	let status = $state<string>('');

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

	function onsave(payload: SavePayload) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload.document));
		if (payload.warnings.length > 0) {
			status = `Saved (${payload.status}) with ${payload.warnings.length} warning(s).`;
		} else {
			status = `Saved as ${payload.status}.`;
		}
	}

	function resetToDefault() {
		document = structuredClone(defaultPage);
		localStorage.removeItem(STORAGE_KEY);
		status = 'Reset to default page.';
	}
</script>

<svelte:head>
	<title>Page Builder Playground</title>
</svelte:head>

<div class="flex items-center justify-between gap-4 border-b border-border bg-background px-4 py-3">
	<div>
		<h1 class="text-lg font-semibold">Page Builder Playground</h1>
		<p class="text-sm text-muted-foreground">
			All built-in components registered. <a class="underline" href="/playground/preview"
				>Open preview</a
			>
		</p>
	</div>
	<div class="flex items-center gap-3">
		{#if status}<span class="text-sm text-muted-foreground">{status}</span>{/if}
		<button
			class="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-accent"
			onclick={resetToDefault}
		>
			Reset
		</button>
	</div>
</div>

<PageBuilder
	config={builderConfig}
	value={document}
	onchange={(d) => (document = d)}
	{onsave}
	title="Playground"
/>
