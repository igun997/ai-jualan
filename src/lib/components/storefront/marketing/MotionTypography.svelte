<script lang="ts">
	interface Props {
		text: string;
		as?: 'h1' | 'h2' | 'p';
		class?: string;
	}
	let { text, as = 'h1', class: className = '' }: Props = $props();
</script>

<svelte:element
	this={as}
	class="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 {className}"
	>{text}</svelte:element
>
