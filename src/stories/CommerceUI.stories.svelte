<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from '$lib/components/ui/button';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import * as Field from '$lib/components/ui/field';
	import * as InputGroup from '$lib/components/ui/input-group';
	import { Spinner } from '$lib/components/ui/spinner';
	import { Switch } from '$lib/components/ui/switch';
	import { Textarea } from '$lib/components/ui/textarea';

	const { Story } = defineMeta({ title: 'Commerce/UI foundation', tags: ['autodocs'] });
</script>

<Story name="Controls">
	<div class="max-w-2xl bg-background p-8 text-foreground">
		<div class="flex flex-col gap-8">
			<section class="flex flex-wrap gap-3">
				<Button>Add to cart</Button>
				<Button variant="secondary">Save for later</Button>
				<Button variant="outline">Preview</Button>
				<Button variant="destructive">Remove</Button>
				<Button disabled><Spinner data-icon="inline-start" />Processing</Button>
			</section>

			<Field.Group>
				<Field.Field>
					<Field.Label for="email">Email address</Field.Label>
					<InputGroup.Root>
						<InputGroup.Input id="email" type="email" placeholder="you@example.com" />
					</InputGroup.Root>
					<Field.Description>Order updates and delivery receipts.</Field.Description>
				</Field.Field>
				<Field.Field data-invalid>
					<Field.Label for="notes">Delivery notes</Field.Label>
					<Textarea id="notes" aria-invalid placeholder="Add delivery instructions" />
					<Field.Error>Enter delivery instructions before saving.</Field.Error>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<Checkbox id="newsletter" />
					<Field.Content>
						<Field.Label for="newsletter">Email me product updates</Field.Label>
						<Field.Description>One email per week, maximum.</Field.Description>
					</Field.Content>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<Switch id="stock-alert" />
					<Field.Content>
						<Field.Label for="stock-alert">Back in stock alerts</Field.Label>
						<Field.Description>Get notified when this item returns.</Field.Description>
					</Field.Content>
				</Field.Field>
			</Field.Group>
		</div>
	</div>
</Story>
