<script lang="ts">
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/brand/svelte-shopframe-favicon-32.png" />
	<link rel="apple-touch-icon" href="/brand/svelte-shopframe-favicon-192.png" />
</svelte:head>
{@render children()}
