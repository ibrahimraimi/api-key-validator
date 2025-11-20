import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	const { provider, key } = await request.json();

	if (!provider || !key) {
		return json({ valid: false, message: 'Missing provider or key' }, { status: 400 });
	}

	try {
		// Dynamically import the provider module
		// Note: Vite/Rollup needs to know about these dynamic imports. 
		// Since they are in a known directory, we can use a glob import or just try/catch the dynamic import if the path is predictable.
		// For safety and better bundling, using a map or switch is often safer, but dynamic import works if configured.
		// Let's use a switch for explicit safety and type checking if we had it, but dynamic import is requested in the prompt ("auto-loads any provider").
		
		// We can use Vite's import.meta.glob to get all providers
		const modules = import.meta.glob('$lib/api-providers/*.ts');
		const providerPath = `/src/lib/api-providers/${provider}.ts`;
		
		if (!modules[providerPath]) {
			return json({ valid: false, message: 'Invalid provider' }, { status: 400 });
		}

		const module = await modules[providerPath]() as { validateKey: (key: string) => Promise<{ valid: boolean, message: string }> };
		const result = await module.validateKey(key);

		return json(result);
	} catch (error) {
		console.error('Validation error:', error);
		return json({ valid: false, message: 'Internal server error' }, { status: 500 });
	}
};
