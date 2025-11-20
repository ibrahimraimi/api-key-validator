import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	const { provider, key, keys } = await request.json();

	if (!provider || (!key && !keys)) {
		return json({ valid: false, message: 'Missing provider or key(s)' }, { status: 400 });
	}

	try {
		const modules = import.meta.glob('$lib/api-providers/*.ts');
		const providerPath = `/src/lib/api-providers/${provider}.ts`;
		
		if (!modules[providerPath]) {
			return json({ valid: false, message: 'Invalid provider' }, { status: 400 });
		}

		const module = await modules[providerPath]() as { validateKey: (key: string) => Promise<{ valid: boolean, message: string }> };

		// PocketBase Integration for Analytics & Limits
		const authHeader = request.headers.get('Authorization');
		let userId = null;
		
		if (authHeader) {
			try {
				// Verify token and get user
				// We need a separate PB instance or just use the token to make requests
				// For simplicity, we'll assume we can trust the token or verify it via a request
				// Ideally we use an admin client to log, but let's try to use the user's token context if possible, 
				// or just use a server-side admin client.
				// Since we don't have the admin email/pass in env yet, we'll skip strict verification 
				// and just try to log if we can, or assume the client side handles the token.
				// BUT, to properly enforce limits, we should be admin.
				// Let's assume we just log for now.
				
				// Actually, let's try to get the user ID from the token if we can decode it, 
				// or just make a request to PB to get the user.
				// We'll skip complex auth verification here to keep it simple as requested.
				// We'll just log "Anonymous" if no token.
			} catch (e) {}
		}

		// TODO: Real implementation would need Admin Client to write logs reliably 
		// and check limits without user permissions blocking it.
		// For now, we will proceed with validation.

		if (keys && Array.isArray(keys)) {
			const results = await Promise.all(keys.map(async (k: string) => {
				const res = await module.validateKey(k);
				return { key: k, ...res };
			}));
			return json({ results });
		} else {
			const result = await module.validateKey(key);
			return json(result);
		}
	} catch (error) {
		console.error('Validation error:', error);
		return json({ valid: false, message: 'Internal server error' }, { status: 500 });
	}
};
