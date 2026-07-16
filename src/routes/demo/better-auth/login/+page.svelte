<script lang="ts">
	import { enhance } from '$app/forms';
	import { m } from '$lib/paraglide/messages';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<h1>{m.demo_login()}</h1>
<form method="post" action="?/signInEmail" use:enhance>
	<label>
		{m.demo_email()}
		<input
			type="email"
			name="email"
			class="mt-1 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
		/>
	</label>
	<label>
		{m.demo_password()}
		<input
			type="password"
			name="password"
			class="mt-1 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
		/>
	</label>
	<label>
		{m.demo_name_registration()}
		<input
			name="name"
			class="mt-1 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
		/>
	</label>
	<button class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
		>{m.demo_login()}</button
	>
	<button
		formaction="?/signUpEmail"
		class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
		>{m.demo_register()}</button
	>
</form>
<p class="text-red-500">{form?.message ?? ''}</p>
