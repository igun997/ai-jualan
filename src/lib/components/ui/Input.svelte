<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { descriptionIds } from './utils';

	interface Props extends Omit<HTMLInputAttributes, 'value'> {
		value?: string;
		label: string;
		description?: string;
		error?: string;
		leading?: Snippet;
		trailing?: Snippet;
	}

	let {
		value = $bindable(''),
		label,
		description,
		error,
		leading,
		trailing,
		class: className,
		id,
		...rest
	}: Props = $props();
	const uid = $props.id();
	let inputId = $derived(id ?? `${uid}-input`);
	let hintId = $derived(description ? `${uid}-hint` : undefined);
	let errorId = $derived(error ? `${uid}-error` : undefined);
</script>

<div class="grid gap-1.5">
	<label for={inputId} class="text-sm font-medium text-zinc-950">{label}</label>
	<div class="relative">
		{#if leading}
			<span
				aria-hidden="true"
				class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-zinc-500"
				>{@render leading()}</span
			>
		{/if}
		<input
			{...rest}
			id={inputId}
			bind:value
			aria-describedby={descriptionIds(hintId, errorId)}
			aria-invalid={error ? 'true' : undefined}
			class={[
				'h-10 w-full rounded-md border bg-white px-3 text-sm text-zinc-950 outline-none placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:opacity-70',
				leading && 'pl-10',
				trailing && 'pr-10',
				error ? 'border-red-600' : 'border-zinc-300',
				className
			]}
		/>
		{#if trailing}
			<span
				aria-hidden="true"
				class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-zinc-500"
				>{@render trailing()}</span
			>
		{/if}
	</div>
	{#if description}<p id={hintId} class="text-sm text-zinc-500">{description}</p>{/if}
	{#if error}<p id={errorId} role="alert" class="text-sm text-red-600">{error}</p>{/if}
</div>
