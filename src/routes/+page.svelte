<script lang="ts">
	import ApiKeyForm from "$lib/components/ui/api-key-form.svelte";
	import { Button } from "$lib/components/ui/button";
	import { Rocket, ArrowRight } from "lucide-svelte";
</script>

<main class="overflow-hidden">
	<section class="relative pt-32 pb-24 lg:pt-48 lg:pb-32">
		<div class="mx-auto max-w-7xl px-6 md:px-12">
			<div class="text-center sm:mx-auto sm:w-10/12 lg:mr-auto lg:mt-0 lg:w-4/5">
				<a
					href="/"
					class="rounded-full mx-auto flex w-fit items-center gap-2 border p-1 pr-3 mb-8 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
				>
					<span class="bg-primary/10 text-primary rounded-full px-2 py-1 text-xs font-medium">New</span>
					<span class="text-sm font-medium">Multi-key Validation Support</span>
					<span class="bg-border block h-4 w-px"></span>
					<ArrowRight class="size-4 text-muted-foreground" />
				</a>

				<h1 class="mt-8 text-4xl font-bold tracking-tight md:text-5xl xl:text-6xl xl:leading-[1.1]">
					Tame the Wild West <br /> of <span class="text-primary">API Key Management</span>
				</h1>
				<p class="mx-auto mt-8 hidden max-w-2xl text-lg text-muted-foreground sm:block">
					Securely validate, manage, and track your API keys for OpenAI, Stripe, GitHub, and more. 
					Never ship broken keys again.
				</p>
				<p class="mx-auto mt-6 max-w-2xl text-muted-foreground sm:hidden">
					Securely validate and manage your API keys with ease.
				</p>

				<div class="mt-8 flex justify-center gap-4">
					<Button size="lg" href="/dashboard">
						<Rocket class="mr-2 size-4" />
						<span class="text-nowrap">Start Validating</span>
					</Button>
					<Button variant="outline" size="lg" href="/providers">
						View Providers
					</Button>
				</div>
			</div>

			<div class="relative mx-auto mt-16 max-w-4xl sm:mt-24">
				<div
					class="absolute inset-0 -top-8 left-1/2 -z-20 h-96 w-full -translate-x-1/2 [background-image:linear-gradient(to_bottom,transparent_98%,theme(colors.zinc.200/75%)_98%),linear-gradient(to_right,transparent_94%,_theme(colors.zinc.200/75%)_94%)] [background-size:16px_35px] [mask:radial-gradient(black,transparent_95%)] dark:opacity-10"
				></div>
				<div
					class="absolute inset-x-0 top-12 -z-1 mx-auto h-1/3 w-2/3 rounded-full bg-primary/20 blur-3xl dark:bg-primary/10"
				></div>

				<ApiKeyForm />
			</div>
		</div>
	</section>
</main>
