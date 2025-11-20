export async function validateKey(key: string) {
	if (!key.startsWith('ghp_') && !key.startsWith('github_pat_')) {
		return { valid: false, message: 'Invalid format. GitHub keys start with "ghp_" or "github_pat_"' };
	}
	try {
		const response = await fetch('https://api.github.com/user', {
			headers: { 
				Authorization: `Bearer ${key}`,
				'User-Agent': 'API-Key-Validator'
			}
		});
		if (response.ok) return { valid: true, message: 'Valid GitHub API Key' };
		return { valid: false, message: 'Invalid API Key' };
	} catch (error) {
		return { valid: false, message: 'Network error during validation' };
	}
}
