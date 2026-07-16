<script lang="ts">
	import {
		CreditCardIcon,
		CustomerSupportIcon,
		DeliveryReturn01Icon,
		DeliveryTruck01Icon
	} from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';
	import type { MegaMenuGroup, NavLink, StorefrontPromise } from './types';

	interface Props {
		ariaLabel: string;
		promisesLabel: string;
		legalLabel: string;
		promises: StorefrontPromise[];
		linkGroups: MegaMenuGroup[];
		paymentLabels: string[];
		support: {
			title: string;
			description: string;
		};
		contact: NavLink;
		legalLinks: NavLink[];
		copyright: string;
	}
	let {
		ariaLabel,
		promisesLabel,
		legalLabel,
		promises,
		linkGroups,
		paymentLabels,
		support,
		contact,
		legalLinks,
		copyright
	}: Props = $props();
	const promiseIcons = {
		delivery: DeliveryTruck01Icon,
		warranty: DeliveryReturn01Icon,
		payments: CreditCardIcon,
		support: CustomerSupportIcon
	};
</script>

<footer class="border-t bg-background" aria-label={ariaLabel}>
	<div class="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
		<section
			class="grid divide-y border-y sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
			aria-label={promisesLabel}
		>
			{#each promises as promise (promise.id)}
				<div class="flex gap-3 py-5 sm:px-6 sm:first:pl-0 lg:first:pl-0">
					<HugeiconsIcon
						icon={promiseIcons[promise.id as keyof typeof promiseIcons] ?? CustomerSupportIcon}
						aria-hidden="true"
						class="mt-0.5 shrink-0 text-primary"
					/>
					<div class="grid gap-1">
						<h2 class="text-sm font-semibold">{promise.title}</h2>
						<p class="text-sm leading-5 text-muted-foreground">{promise.description}</p>
					</div>
				</div>
			{/each}
		</section>
		<div
			class="grid max-w-5xl gap-10 py-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,1.2fr)]"
		>
			{#each linkGroups as group (group.label)}
				<nav class="grid content-start gap-3" aria-label={group.label}>
					<h2 class="text-sm font-semibold">{group.label}</h2>
					<ul class="grid gap-2 text-sm text-muted-foreground">
						{#each group.links as link (link.href)}<li>
								<a
									class="inline-flex min-h-9 items-center hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
									href={link.href}>{link.label}</a
								>
							</li>{/each}
					</ul>
				</nav>
			{/each}
			<section class="grid content-start gap-3">
				<h2 class="text-sm font-semibold">{support.title}</h2>
				<p class="max-w-xs text-sm leading-5 text-muted-foreground">{support.description}</p>
				<Button href={contact.href} variant="outline" class="w-fit">{contact.label}</Button>
			</section>
		</div>
	</div>
	<Separator />
	<div class="bg-muted/40">
		<div
			class="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-muted-foreground sm:px-6 lg:px-8"
		>
			<p>{copyright}</p>
			<p>{paymentLabels.join(' · ')}</p>
			<nav class="flex gap-1" aria-label={legalLabel}>
				{#each legalLinks as link (link.href)}<a
						class="inline-flex min-h-9 items-center px-2 hover:text-foreground"
						href={link.href}>{link.label}</a
					>{/each}
			</nav>
		</div>
	</div>
</footer>
