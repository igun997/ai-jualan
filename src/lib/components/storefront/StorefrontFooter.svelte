<script lang="ts">
	import { Button } from '$lib/components/ui/button';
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

<footer class="border-t bg-background" aria-label="Storefront information">
	<div class="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
		<section
			class="grid divide-y border-y sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
			aria-label="Store promises"
		>
			{#each promises as promise (promise.id)}
				<div class="grid gap-1 py-5 sm:px-6 sm:first:pl-0 lg:first:pl-0">
					<h2 class="text-sm font-semibold">{promise.title}</h2>
					<p class="text-sm leading-5 text-muted-foreground">{promise.description}</p>
				</div>
			{/each}
		</section>
		<div class="grid gap-10 py-10 md:grid-cols-3">
			{#each linkGroups as group (group.label)}
				<nav class="grid content-start gap-3" aria-label={group.label}>
					<h2 class="text-sm font-semibold">{group.label}</h2>
					<ul class="grid gap-2 text-sm text-muted-foreground">
						{#each group.links as link (link.href)}<li>
								<a
									class="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
									href={link.href}>{link.label}</a
								>
							</li>{/each}
					</ul>
				</nav>
			{/each}
			<section class="grid content-start gap-3">
				<h2 class="text-sm font-semibold">Need a second opinion?</h2>
				<p class="max-w-xs text-sm leading-5 text-muted-foreground">
					Part compatibility, performance targets, and delivery questions answered by people.
				</p>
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
			<nav class="flex gap-4" aria-label="Legal">
				{#each legalLinks as link (link.href)}<a class="hover:text-foreground" href={link.href}
						>{link.label}</a
					>{/each}
			</nav>
		</div>
	</div>
</footer>
