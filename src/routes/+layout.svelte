<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { currentUser, pb } from '$lib/pocketbase';
	import { Button } from "$lib/components/ui/button";
	import { goto } from '$app/navigation';

	let { children } = $props();

	function logout() {
		pb.authStore.clear();
		goto('/login');
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen flex flex-col">
	<header class="border-b border-zinc-200 dark:border-zinc-800 p-4 flex items-center justify-between bg-white dark:bg-zinc-950">
		<div class="flex items-center gap-4">
			<a href="/" class="text-xl font-bold flex items-center gap-2">
				<img src={favicon} alt="Logo" class="w-6 h-6" />
				API Validator
			</a>
			{#if $currentUser}
				<nav class="hidden md:flex items-center gap-4 text-sm font-medium">
					<a href="/dashboard" class="hover:text-primary">Dashboard</a>
					<a href="/providers" class="hover:text-primary">Providers</a>
				</nav>
			{/if}
		</div>
		<div class="flex items-center gap-4">
			{#if $currentUser}
				<span class="text-sm text-muted-foreground hidden sm:inline">{$currentUser.email}</span>
				<Button variant="outline" size="sm" onclick={logout}>Logout</Button>
			{:else}
				<Button variant="ghost" size="sm" href="/login">Login</Button>
				<Button size="sm" href="/register">Register</Button>
			{/if}
		</div>
	</header>

	<main class="flex-1">
		{@render children()}
	</main>
</div>
