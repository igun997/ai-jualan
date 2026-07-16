<script lang="ts">
	import { StarIcon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import { Textarea } from '$lib/components/ui/textarea';
	import { m } from '$lib/paraglide/messages';

	export interface CommentDraft {
		rating: number;
		comment: string;
	}
	interface Props {
		onSubmit?: (draft: CommentDraft) => void;
		submitLabel?: string;
	}
	let { onSubmit, submitLabel = m.review_post() }: Props = $props();
	let rating = $state(0);
	let comment = $state('');
	let error = $derived(rating === 0 || !comment.trim() ? m.review_validation() : '');
	function submit() {
		if (error) return;
		onSubmit?.({ rating, comment: comment.trim() });
		comment = '';
		rating = 0;
	}
</script>

<Card.Root size="sm" class="gap-4">
	<Card.Header class="gap-1"
		><Card.Title class="text-base">{m.review_write_title()}</Card.Title><Card.Description
			>{m.review_write_description()}</Card.Description
		></Card.Header
	>
	<Card.Content class="grid gap-3">
		<div class="flex gap-1" aria-label={m.review_rating()}>
			{#each [1, 2, 3, 4, 5] as value (value)}<Button
					aria-label={m.review_rating_value({ value })}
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
			aria-label={m.review_comment_label()}
			bind:value={comment}
			placeholder={m.review_comment_placeholder()}
			rows={4}
		/>
		{#if error && (rating > 0 || comment)}<p class="text-sm text-destructive">{error}</p>{/if}
		<Button onclick={submit} disabled={Boolean(error)}>{submitLabel}</Button>
	</Card.Content>
</Card.Root>
