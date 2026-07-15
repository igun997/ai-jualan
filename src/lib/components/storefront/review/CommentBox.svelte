<script lang="ts">
	import { StarIcon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import { Textarea } from '$lib/components/ui/textarea';

	export interface CommentDraft {
		rating: number;
		comment: string;
	}
	interface Props {
		onSubmit?: (draft: CommentDraft) => void;
		submitLabel?: string;
	}
	let { onSubmit, submitLabel = 'Post review' }: Props = $props();
	let rating = $state(0);
	let comment = $state('');
	let error = $derived(
		rating === 0 || !comment.trim() ? 'Choose a rating and write a comment.' : ''
	);
	function submit() {
		if (error) return;
		onSubmit?.({ rating, comment: comment.trim() });
		comment = '';
		rating = 0;
	}
</script>

<Card.Root size="sm" class="gap-4">
	<Card.Header class="gap-1"
		><Card.Title class="text-base">Write a review</Card.Title><Card.Description
			>Rate product, then share a concise note.</Card.Description
		></Card.Header
	>
	<Card.Content class="grid gap-3">
		<div class="flex gap-1" aria-label="Rating">
			{#each [1, 2, 3, 4, 5] as value (value)}<Button
					aria-label={`${value} stars`}
					variant="ghost"
					size="icon-sm"
					onclick={() => (rating = value)}
					><HugeiconsIcon
						icon={StarIcon}
						aria-hidden="true"
						class={value <= rating ? 'fill-current text-amber-500' : 'text-muted-foreground'}
					/></Button
				>{/each}
		</div>
		<Textarea
			aria-label="Review comment"
			bind:value={comment}
			placeholder="Share your experience"
			rows={4}
		/>
		{#if error && (rating > 0 || comment)}<p class="text-sm text-destructive">{error}</p>{/if}
		<Button onclick={submit} disabled={Boolean(error)}>{submitLabel}</Button>
	</Card.Content>
</Card.Root>
