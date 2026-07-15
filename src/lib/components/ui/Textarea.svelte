<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { descriptionIds } from './utils';

	interface Props extends Omit<HTMLTextareaAttributes, 'value'> {
		value?: string;
		label: string;
		description?: string;
		error?: string;
	}

	let {
		value = $bindable(''),
		label,
		description,
		error,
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
	<textarea
		{...rest}
		id={inputId}
		bind:value
		aria-describedby={descriptionIds(hintId, errorId)}
		aria-invalid={error ? 'true' : undefined}
		class={[
			'min-h-24 w-full resize-y rounded-md border bg-white px-3 py-2 text-sm text-zinc-950 outline-none placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:opacity-70',
			error ? 'border-red-600' : 'border-zinc-300',
			className
		]}></textarea>
	{#if description}<p id={hintId} class="text-sm text-zinc-500">{description}</p>{/if}
	{#if error}<p id={errorId} role="alert" class="text-sm text-red-600">{error}</p>{/if}
</div>
