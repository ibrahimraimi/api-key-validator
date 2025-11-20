<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import * as Select from "$lib/components/ui/select";
	import * as Card from "$lib/components/ui/card";
	import { Loader2, CheckCircle, XCircle, ShieldCheck } from "lucide-svelte";

	let selectedProvider = $state("");
	let apiKey = $state("");
	let isValidating = $state(false);
	let result = $state<{ valid: boolean; message: string } | null>(null);

	const providers = [
		{ value: "openai", label: "OpenAI" },
		{ value: "stripe", label: "Stripe" },
		{ value: "github", label: "GitHub" }
	];

	async function validate() {
		if (!selectedProvider || !apiKey) return;

		isValidating = true;
		result = null;

		try {
			const res = await fetch("/api/validate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ provider: selectedProvider, key: apiKey })
			});
			result = await res.json();
		} catch (e) {
			result = { valid: false, message: "Validation failed" };
		} finally {
			isValidating = false;
		}
	}
</script>

<div class="w-full max-w-md mx-auto space-y-6">
	<Card.Root class="border-zinc-200 dark:border-zinc-800 shadow-sm">
		<Card.Header>
			<Card.Title class="flex items-center gap-2 text-xl">
				<ShieldCheck class="w-6 h-6 text-primary" />
				API Key Validator
			</Card.Title>
			<Card.Description>
				Securely validate your API keys for various providers.
			</Card.Description>
		</Card.Header>
		<Card.Content class="space-y-4">
			<div class="space-y-2">
				<label for="provider" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Provider</label>
				<Select.Root type="single" bind:value={selectedProvider}>
					<Select.Trigger class="w-full">
						{providers.find((p) => p.value === selectedProvider)?.label ?? "Select a provider"}
					</Select.Trigger>
					<Select.Content>
						{#each providers as provider}
							<Select.Item value={provider.value}>{provider.label}</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
			</div>

			<div class="space-y-2">
				<label for="apikey" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">API Key</label>
				<Input 
					id="apikey" 
					type="password" 
					placeholder="sk-..." 
					bind:value={apiKey} 
					class="font-mono"
				/>
			</div>

			{#if result}
				<div class={`p-4 rounded-md flex items-center gap-3 text-sm font-medium ${result.valid ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'}`}>
					{#if result.valid}
						<CheckCircle class="w-5 h-5" />
					{:else}
						<XCircle class="w-5 h-5" />
					{/if}
					{result.message}
				</div>
			{/if}
		</Card.Content>
		<Card.Footer>
			<Button class="w-full" onclick={validate} disabled={!selectedProvider || !apiKey || isValidating}>
				{#if isValidating}
					<Loader2 class="w-4 h-4 mr-2 animate-spin" />
					Validating...
				{:else}
					Validate Key
				{/if}
			</Button>
		</Card.Footer>
	</Card.Root>
</div>
