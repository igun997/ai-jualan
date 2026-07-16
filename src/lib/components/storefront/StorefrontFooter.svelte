<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import { Separator } from '$lib/components/ui/separator';

	interface Link {
		label: string;
		href: string;
	}
	interface PromiseCard {
		id: string;
		title: string;
		description: string;
	}
	interface LinkGroup {
		label: string;
		links: Link[];
	}
	interface Props {
		promises: PromiseCard[];
		linkGroups: LinkGroup[];
		paymentLabels: string[];
		contact: Link;
		legalLinks: Link[];
		copyright: string;
	}
	let { promises, linkGroups, paymentLabels, contact, legalLinks, copyright }: Props = $props();
</script>

<footer class="border-t bg-muted/30" aria-label="Storefront information">
	<div class="mx-auto grid max-w-screen-2xl gap-10 px-4 py-12 sm:px-6 lg:px-8">
		<section class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Store promises">
			{#each promises as promise (promise.id)}
				<Card.Root class="border-0 bg-transparent shadow-none"
					><Card.Content class="grid gap-1 p-0"
						><h2 class="text-sm font-semibold">{promise.title}</h2>
						<p class="text-sm text-muted-foreground">{promise.description}</p></Card.Content
					></Card.Root
				>
			{/each}
		</section>
		<Separator />
		<div class="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
			<nav class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" aria-label="Footer navigation">
				{#each linkGroups as group (group.label)}
					<section class="grid content-start gap-3">
						<h2 class="text-sm font-semibold">{group.label}</h2>
						<ul class="grid gap-2 text-sm text-muted-foreground">
							{#each group.links as link (link.href)}<li>
									<a
										class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
										href={link.href}>{link.label}</a
									>
								</li>{/each}
						</ul>
					</section>
				{/each}
			</nav>
			<div class="grid content-start gap-3">
				<p class="text-sm font-semibold">Need a second opinion?</p>
				<p class="max-w-xs text-sm text-muted-foreground">
					Part compatibility, performance targets, and delivery questions answered by people.
				</p>
				<Button href={contact.href} variant="outline">{contact.label}</Button>
			</div>
		</div>
		<Separator />
		<div class="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
			<p>{copyright}</p>
			<p>{paymentLabels.join(' · ')}</p>
			<nav class="flex gap-4" aria-label="Legal">
				{#each legalLinks as link (link.href)}<a class="hover:text-foreground" href={link.href}
						>{link.label}</a
					>{/each}
			</nav>
		</div>
	</div>
</footer>
