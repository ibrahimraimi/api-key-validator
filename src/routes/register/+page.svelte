<script lang="ts">
	import { pb } from '$lib/pocketbase';
	import { goto } from '$app/navigation';
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import * as Card from "$lib/components/ui/card";
	import { Loader2 } from "lucide-svelte";

	let email = $state("");
	let password = $state("");
	let passwordConfirm = $state("");
	let isLoading = $state(false);
	let error = $state("");

	async function register() {
		if (password !== passwordConfirm) {
			error = "Passwords do not match";
			return;
		}

		isLoading = true;
		error = "";
		try {
			await pb.collection('users').create({
				email,
				password,
				passwordConfirm
			});
			await pb.collection('users').authWithPassword(email, password);
			goto('/dashboard');
		} catch (e: any) {
			error = e.message || "Registration failed";
		} finally {
			isLoading = false;
		}
	}
</script>

<div class="min-h-screen flex items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-950">
	<Card.Root class="w-full max-w-sm">
		<Card.Header>
			<Card.Title class="text-2xl">Register</Card.Title>
			<Card.Description>Create a new account</Card.Description>
		</Card.Header>
		<Card.Content class="space-y-4">
			<div class="space-y-2">
				<label for="email" class="text-sm font-medium">Email</label>
				<Input id="email" type="email" bind:value={email} placeholder="m@example.com" />
			</div>
			<div class="space-y-2">
				<label for="password" class="text-sm font-medium">Password</label>
				<Input id="password" type="password" bind:value={password} />
			</div>
			<div class="space-y-2">
				<label for="passwordConfirm" class="text-sm font-medium">Confirm Password</label>
				<Input id="passwordConfirm" type="password" bind:value={passwordConfirm} />
			</div>
			{#if error}
				<p class="text-sm text-red-500">{error}</p>
			{/if}
		</Card.Content>
		<Card.Footer class="flex flex-col gap-4">
			<Button class="w-full" onclick={register} disabled={isLoading}>
				{#if isLoading}
					<Loader2 class="w-4 h-4 mr-2 animate-spin" />
					Creating account...
				{:else}
					Register
				{/if}
			</Button>
			<p class="text-sm text-center text-muted-foreground">
				Already have an account? <a href="/login" class="underline">Login</a>
			</p>
		</Card.Footer>
	</Card.Root>
</div>
