<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { descriptionIds } from './utils';

	interface Props extends Omit<HTMLInputAttributes, 'checked' | 'type'> {
		checked?: boolean;
		label: string;
		description?: string;
		error?: string;
	}

	let {
		checked = $bindable(false),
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

<div class={['grid gap-1.5', className]}>
	<label class="flex cursor-pointer items-start gap-3 text-sm font-medium text-zinc-950">
		<input
			{...rest}
			id={inputId}
			type="checkbox"
			bind:checked
			aria-describedby={descriptionIds(hintId, errorId)}
			aria-invalid={error ? 'true' : undefined}
			class="mt-0.5 size-4 rounded border-zinc-300 text-zinc-950 focus:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
		/>
		<span>{label}</span>
	</label>
	{#if description}<p id={hintId} class="pl-7 text-sm text-zinc-500">{description}</p>{/if}
	{#if error}<p id={errorId} role="alert" class="pl-7 text-sm text-red-600">{error}</p>{/if}
</div>
