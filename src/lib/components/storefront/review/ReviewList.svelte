<script lang="ts">
	import { Comment01Icon, StarIcon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import * as Avatar from '$lib/components/ui/avatar';
	import * as Empty from '$lib/components/ui/empty';
	import type { Review } from '../domain';
	import CommentBox, { type CommentDraft } from './CommentBox.svelte';
	import { m } from '$lib/paraglide/messages';
	interface Props {
		reviews?: Review[];
		onCommentSubmit?: (draft: CommentDraft) => void;
		showCommentBox?: boolean;
	}
	let { reviews = [], onCommentSubmit, showCommentBox = true }: Props = $props();
</script>

<section class="grid gap-5" aria-label={m.reviews_label()}>
	<div class="flex items-center justify-between">
		<h2 class="font-heading text-xl">{m.reviews_title()}</h2>
		<span class="text-sm text-muted-foreground">{m.review_count({ count: reviews.length })}</span>
	</div>
	{#if reviews.length}<div class="grid gap-5">
			{#each reviews as review (review.id)}<article class="grid gap-3 border-b pb-5 last:border-0">
					<div class="flex items-center gap-3">
						<Avatar.Root
							><Avatar.Image src={review.avatar} alt={review.author} /><Avatar.Fallback
								>{review.author.slice(0, 1)}</Avatar.Fallback
							></Avatar.Root
						>
						<div>
							<p class="text-sm font-medium">{review.author}</p>
							<div class="flex items-center gap-1">
								{#each [1, 2, 3, 4, 5] as star (star)}<HugeiconsIcon
										icon={StarIcon}
										aria-hidden="true"
										class="size-3 {star <= review.rating
											? 'fill-current text-amber-500'
											: 'text-muted-foreground'}"
									/>{/each}
							</div>
						</div>
						<time class="ml-auto text-xs text-muted-foreground">{review.createdAt}</time>
					</div>
					<p class="text-sm leading-6">{review.comment}</p>
				</article>{/each}
		</div>{:else}<Empty.Root class="border border-dashed py-8"
			><Empty.Header
				><Empty.Media variant="icon"
					><HugeiconsIcon icon={Comment01Icon} aria-hidden="true" /></Empty.Media
				><Empty.Title>{m.reviews_empty_title()}</Empty.Title><Empty.Description
					>{m.reviews_empty_description()}</Empty.Description
				></Empty.Header
			></Empty.Root
		>{/if}
	{#if showCommentBox}<CommentBox onSubmit={onCommentSubmit} />{/if}
</section>
