<script lang="ts">
	import { enhance } from '$app/forms';
	import { m } from '$lib/paraglide/messages';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<h1>{m.demo_greeting({ name: data.user.name })}</h1>
<p>{m.demo_user_id({ userId: data.user.id })}</p>
<form method="post" action="?/signOut" use:enhance>
	<button class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
		>{m.demo_sign_out()}</button
	>
</form>
