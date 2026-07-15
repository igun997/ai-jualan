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
			role="switch"
			bind:checked
			aria-checked={checked}
			aria-describedby={descriptionIds(hintId, errorId)}
			aria-invalid={error ? 'true' : undefined}
			class="peer sr-only"
		/>
		<span
			class="mt-0.5 flex h-5 w-9 shrink-0 items-center rounded-full bg-zinc-300 p-0.5 transition peer-checked:bg-zinc-950 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-zinc-950 peer-disabled:opacity-50"
		>
			<span class="size-4 rounded-full bg-white transition peer-checked:translate-x-4"></span>
		</span>
		<span>{label}</span>
	</label>
	{#if description}<p id={hintId} class="pl-12 text-sm text-zinc-500">{description}</p>{/if}
	{#if error}<p id={errorId} role="alert" class="pl-12 text-sm text-red-600">{error}</p>{/if}
</div>
