<script lang="ts">
	import { onMount } from 'svelte';
	import { currentUser, pb } from '$lib/pocketbase';
	import { goto } from '$app/navigation';
	import * as Card from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import * as Dialog from "$lib/components/ui/dialog";
	import * as Select from "$lib/components/ui/select";
	import { Plus, Trash2, Loader2 } from "lucide-svelte";

	let savedKeys = $state<any[]>([]);
	let isLoading = $state(true);
	let isAdding = $state(false);
	let newKeyLabel = $state("");
	let newKeyProvider = $state("");
	let newKeyValue = $state("");
	let dialogOpen = $state(false);

	const providers = [
		{ value: "openai", label: "OpenAI" },
		{ value: "stripe", label: "Stripe" },
		{ value: "github", label: "GitHub" }
	];

	onMount(async () => {
		if (!pb.authStore.isValid) {
			goto('/login');
			return;
		}
		await loadKeys();
	});

	async function loadKeys() {
		try {
			const records = await pb.collection('api_keys').getList(1, 50, {
				sort: '-created',
			});
			savedKeys = records.items;
		} catch (e) {
			console.error("Failed to load keys", e);
		} finally {
			isLoading = false;
		}
	}

	async function addKey() {
		if (!newKeyLabel || !newKeyProvider || !newKeyValue) return;
		isAdding = true;
		try {
			await pb.collection('api_keys').create({
				user: $currentUser?.id,
				label: newKeyLabel,
				provider: newKeyProvider,
				key: newKeyValue
			});
			await loadKeys();
			dialogOpen = false;
			newKeyLabel = "";
			newKeyProvider = "";
			newKeyValue = "";
		} catch (e) {
			console.error("Failed to add key", e);
		} finally {
			isAdding = false;
		}
	}

	async function deleteKey(id: string) {
		if (!confirm("Are you sure you want to delete this key?")) return;
		try {
			await pb.collection('api_keys').delete(id);
			await loadKeys();
		} catch (e) {
			console.error("Failed to delete key", e);
		}
	}
</script>

<div class="container mx-auto px-8 pb-8 pt-28 space-y-8">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold">Dashboard</h1>
			<p class="text-muted-foreground">Manage your API keys and view usage.</p>
		</div>
		<Dialog.Root bind:open={dialogOpen}>
			<Dialog.Trigger>
				<Button>
					<Plus class="w-4 h-4 mr-2" />
					Add Key
				</Button>
			</Dialog.Trigger>
			<Dialog.Content>
				<Dialog.Header>
					<Dialog.Title>Add New API Key</Dialog.Title>
					<Dialog.Description>Save an API key for easy validation.</Dialog.Description>
				</Dialog.Header>
				<div class="space-y-4 py-4">
					<div class="space-y-2">
						<label for="label" class="text-sm font-medium">Label</label>
						<Input id="label" bind:value={newKeyLabel} placeholder="My OpenAI Key" />
					</div>
					<div class="space-y-2">
						<label for="provider" class="text-sm font-medium">Provider</label>
						<Select.Root type="single" bind:value={newKeyProvider}>
							<Select.Trigger class="w-full">
								{providers.find((p) => p.value === newKeyProvider)?.label ?? "Select a provider"}
							</Select.Trigger>
							<Select.Content>
								{#each providers as provider}
									<Select.Item value={provider.value}>{provider.label}</Select.Item>
								{/each}
							</Select.Content>
						</Select.Root>
					</div>
					<div class="space-y-2">
						<label for="key" class="text-sm font-medium">API Key</label>
						<Input id="key" type="password" bind:value={newKeyValue} placeholder="sk-..." />
					</div>
				</div>
				<Dialog.Footer>
					<Button onclick={addKey} disabled={isAdding || !newKeyLabel || !newKeyProvider || !newKeyValue}>
						{#if isAdding}
							<Loader2 class="w-4 h-4 mr-2 animate-spin" />
							Saving...
						{:else}
							Save Key
						{/if}
					</Button>
				</Dialog.Footer>
			</Dialog.Content>
		</Dialog.Root>
	</div>

	<div class="grid gap-4 md:grid-cols-3">
		<Card.Root>
			<Card.Header>
				<Card.Title>Total Validations</Card.Title>
			</Card.Header>
			<Card.Content>
				<div class="text-2xl font-bold">0</div>
			</Card.Content>
		</Card.Root>
		<Card.Root>
			<Card.Header>
				<Card.Title>Saved Keys</Card.Title>
			</Card.Header>
			<Card.Content>
				<div class="text-2xl font-bold">{savedKeys.length}</div>
			</Card.Content>
		</Card.Root>
		<Card.Root>
			<Card.Header>
				<Card.Title>Usage Limit</Card.Title>
			</Card.Header>
			<Card.Content>
				<div class="text-2xl font-bold">0 / 100</div>
			</Card.Content>
		</Card.Root>
	</div>

	<Card.Root>
		<Card.Header>
			<Card.Title>Your Keys</Card.Title>
			<Card.Description>List of your saved API keys.</Card.Description>
		</Card.Header>
		<Card.Content>
			{#if isLoading}
				<div class="flex justify-center p-4">
					<Loader2 class="w-6 h-6 animate-spin text-muted-foreground" />
				</div>
			{:else if savedKeys.length === 0}
				<div class="text-center p-4 text-muted-foreground">No keys saved yet.</div>
			{:else}
				<div class="space-y-2">
					{#each savedKeys as key}
						<div class="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
							<div>
								<div class="font-medium">{key.label}</div>
								<div class="text-xs text-muted-foreground uppercase">{key.provider}</div>
							</div>
							<Button variant="ghost" size="icon" class="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" onclick={() => deleteKey(key.id)}>
								<Trash2 class="w-4 h-4" />
							</Button>
						</div>
					{/each}
				</div>
			{/if}
		</Card.Content>
	</Card.Root>
</div>
