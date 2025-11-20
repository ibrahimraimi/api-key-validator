<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Badge } from "$lib/components/ui/badge";
	import { CheckCircle, ExternalLink } from "lucide-svelte";

	const providers = [
		{
			id: "openai",
			name: "OpenAI",
			description: "Validate OpenAI API keys starting with 'sk-'",
			status: "active",
			docs: "https://platform.openai.com/docs/api-reference/authentication"
		},
		{
			id: "stripe",
			name: "Stripe",
			description: "Validate Stripe API keys (Test & Live)",
			status: "active",
			docs: "https://stripe.com/docs/keys"
		},
		{
			id: "github",
			name: "GitHub",
			description: "Validate GitHub Personal Access Tokens",
			status: "active",
			docs: "https://docs.github.com/en/authentication"
		}
	];
</script>

<div class="container mx-auto px-8 pb-8 pt-28 space-y-8">
	<div class="space-y-2">
		<h1 class="text-3xl font-bold">API Providers</h1>
		<p class="text-muted-foreground">Discover supported API providers and their validation details.</p>
	</div>

	<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each providers as provider}
			<Card.Root>
				<Card.Header>
					<div class="flex items-center justify-between">
						<Card.Title>{provider.name}</Card.Title>
						<Badge variant="secondary" class="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">
							<CheckCircle class="w-3 h-3 mr-1" />
							{provider.status}
						</Badge>
					</div>
					<Card.Description>{provider.description}</Card.Description>
				</Card.Header>
				<Card.Footer>
					<a 
						href={provider.docs} 
						target="_blank" 
						rel="noopener noreferrer"
						class="text-sm text-primary hover:underline flex items-center gap-1"
					>
						View Documentation <ExternalLink class="w-3 h-3" />
					</a>
				</Card.Footer>
			</Card.Root>
		{/each}
	</div>
</div>
