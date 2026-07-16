<script lang="ts">
	import {
		CustomerSupportIcon,
		DeliveryReturn01Icon,
		DeliveryTruck01Icon
	} from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { m } from '$lib/paraglide/messages';
	import type { ServicePromise } from './types';

	const icons: Record<ServicePromise['icon'], typeof DeliveryTruck01Icon> = {
		delivery: DeliveryTruck01Icon,
		returns: DeliveryReturn01Icon,
		support: CustomerSupportIcon
	};

	interface Props {
		promises?: ServicePromise[];
	}

	let { promises = [] }: Props = $props();
</script>

{#if promises.length}
	<section class="border-y border-border py-8" aria-label={m.homepage_promises_label()}>
		<ul class="grid gap-6 sm:grid-cols-3">
			{#each promises as promise (promise.id)}
				<li class="grid gap-3">
					<HugeiconsIcon
						icon={icons[promise.icon]}
						aria-hidden="true"
						class="size-6 text-primary"
					/>
					<div class="grid gap-1.5">
						<h2 class="text-sm font-semibold">{promise.title}</h2>
						<p class="text-sm leading-6 text-muted-foreground">{promise.description}</p>
					</div>
				</li>
			{/each}
		</ul>
	</section>
{/if}
