export async function validateKey(key: string) {
	if (!key.startsWith('sk-')) {
		return { valid: false, message: 'Invalid format. OpenAI keys start with "sk-"' };
	}
	try {
		const response = await fetch('https://api.openai.com/v1/models', {
			headers: { Authorization: `Bearer ${key}` }
		});
		if (response.ok) return { valid: true, message: 'Valid OpenAI API Key' };
		return { valid: false, message: 'Invalid API Key or expired' };
	} catch (error) {
		return { valid: false, message: 'Network error during validation' };
	}
}
