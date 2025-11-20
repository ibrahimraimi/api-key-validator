export async function validateKey(key: string) {
	if (!key.startsWith('sk_test_') && !key.startsWith('sk_live_')) {
		return { valid: false, message: 'Invalid format. Stripe keys start with "sk_test_" or "sk_live_"' };
	}
	try {
		const response = await fetch('https://api.stripe.com/v1/balance', {
			headers: { Authorization: `Bearer ${key}` }
		});
		if (response.ok) return { valid: true, message: 'Valid Stripe API Key' };
		return { valid: false, message: 'Invalid API Key' };
	} catch (error) {
		return { valid: false, message: 'Network error during validation' };
	}
}
