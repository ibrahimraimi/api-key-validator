<script lang="ts">
	import ApiKeyForm from "$lib/components/ui/api-key-form.svelte";
</script>

<div class="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4">
	<div class="w-full max-w-2xl text-center space-y-8">
		<div class="space-y-2">
			<h1 class="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
				API Key Validator
			</h1>
			<p class="text-lg text-zinc-600 dark:text-zinc-400">
				Securely validate your API keys for OpenAI, Stripe, and GitHub.
			</p>
		</div>

		<ApiKeyForm />

		<p class="text-sm text-zinc-500 dark:text-zinc-500 pt-8">
			Keys are sent securely to our server for validation and never stored.
		</p>
	</div>
</div>
