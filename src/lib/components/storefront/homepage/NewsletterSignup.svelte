<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import type { NewsletterData } from './types';

	interface Props {
		newsletter: NewsletterData;
		disabled?: boolean;
		onSubscribe?: (email: string) => void;
	}

	let { newsletter, disabled = false, onSubscribe }: Props = $props();
	let email = $state('');
	let status = $state<'idle' | 'error' | 'success'>('idle');
	let input = $state<HTMLInputElement | null>(null);

	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!input?.checkValidity()) {
			status = 'error';
			return;
		}
		status = 'success';
		onSubscribe?.(email);
	}
</script>

<section
	class="grid gap-5 rounded-2xl bg-secondary p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8"
	aria-labelledby="newsletter-title"
>
	<div class="grid gap-2">
		<h2 id="newsletter-title" class="font-heading text-2xl">{newsletter.title}</h2>
		<p class="max-w-prose text-sm leading-6 text-muted-foreground">{newsletter.description}</p>
	</div>
	<form class="grid gap-2 sm:min-w-80" onsubmit={submit} novalidate>
		<Input
			bind:ref={input}
			bind:value={email}
			type="email"
			placeholder={newsletter.placeholder}
			aria-label={newsletter.placeholder}
			aria-describedby="newsletter-status"
			aria-invalid={status === 'error'}
			{disabled}
			required
		/>
		<Button type="submit" {disabled}>{newsletter.submitLabel}</Button>
		<p
			id="newsletter-status"
			aria-live="polite"
			class="text-sm"
			class:text-destructive={status === 'error'}
		>
			{status === 'error'
				? newsletter.invalidEmailMessage
				: status === 'success'
					? newsletter.successMessage
					: ''}
		</p>
	</form>
</section>
