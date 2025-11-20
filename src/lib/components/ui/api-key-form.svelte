<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { pb } from "$lib/pocketbase";
	import { Input } from "$lib/components/ui/input";
	import * as Select from "$lib/components/ui/select";
	import * as Card from "$lib/components/ui/card";
	import { Loader2, CheckCircle, XCircle, ShieldCheck, List, Key } from "lucide-svelte";

	let selectedProvider = $state("");
	let apiKey = $state("");
	let bulkKeys = $state("");
	let mode = $state<"single" | "bulk">("single");
	let isValidating = $state(false);
	let result = $state<{ valid: boolean; message: string } | null>(null);
	let bulkResults = $state<{ key: string; valid: boolean; message: string }[] | null>(null);

	const providers = [
		{ value: "openai", label: "OpenAI" },
		{ value: "stripe", label: "Stripe" },
		{ value: "github", label: "GitHub" }
	];

	async function validate() {
		if (!selectedProvider) return;
		if (mode === "single" && !apiKey) return;
		if (mode === "bulk" && !bulkKeys) return;

		isValidating = true;
		result = null;
		bulkResults = null;

		try {
			const body = mode === "single" 
				? { provider: selectedProvider, key: apiKey }
				: { provider: selectedProvider, keys: bulkKeys.split('\n').map(k => k.trim()).filter(k => k) };

			const headers: Record<string, string> = { "Content-Type": "application/json" };
			if (pb.authStore.isValid) {
				headers["Authorization"] = pb.authStore.token;
			}

			const res = await fetch("/api/validate", {
				method: "POST",
				headers,
				body: JSON.stringify(body)
			});
			
			const data = await res.json();
			if (mode === "single") {
				result = data;
			} else {
				bulkResults = data.results;
			}
		} catch (e) {
			if (mode === "single") {
				result = { valid: false, message: "Validation failed" };
			}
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
			<div class="flex items-center gap-2 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
				<button 
					class={`flex-1 text-sm font-medium py-1.5 rounded-md transition-colors flex items-center justify-center gap-2 ${mode === 'single' ? 'bg-white dark:bg-zinc-800 shadow-sm text-zinc-900 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'}`}
					onclick={() => mode = 'single'}
				>
					<Key class="w-4 h-4" /> Single
				</button>
				<button 
					class={`flex-1 text-sm font-medium py-1.5 rounded-md transition-colors flex items-center justify-center gap-2 ${mode === 'bulk' ? 'bg-white dark:bg-zinc-800 shadow-sm text-zinc-900 dark:text-zinc-100' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'}`}
					onclick={() => mode = 'bulk'}
				>
					<List class="w-4 h-4" /> Bulk
				</button>
			</div>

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

			{#if mode === 'single'}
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
			{:else}
				<div class="space-y-2">
					<label for="bulkkeys" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">API Keys (one per line)</label>
					<textarea 
						id="bulkkeys" 
						placeholder="sk-...\nsk-..." 
						bind:value={bulkKeys} 
						class="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 font-mono"
					></textarea>
				</div>

				{#if bulkResults}
					<div class="space-y-2 max-h-[200px] overflow-y-auto">
						{#each bulkResults as res}
							<div class={`p-2 rounded-md flex items-center justify-between text-sm ${res.valid ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'}`}>
								<span class="font-mono truncate max-w-[150px]">{res.key}</span>
								<span class="flex items-center gap-1">
									{#if res.valid}
										<CheckCircle class="w-4 h-4" /> Valid
									{:else}
										<XCircle class="w-4 h-4" /> Invalid
									{/if}
								</span>
							</div>
						{/each}
					</div>
				{/if}
			{/if}
		</Card.Content>
		<Card.Footer>
			<Button class="w-full" onclick={validate} disabled={!selectedProvider || (mode === 'single' ? !apiKey : !bulkKeys) || isValidating}>
				{#if isValidating}
					<Loader2 class="w-4 h-4 mr-2 animate-spin" />
					Validating...
				{:else}
					Validate {mode === 'single' ? 'Key' : 'Keys'}
				{/if}
			</Button>
		</Card.Footer>
	</Card.Root>
</div>
