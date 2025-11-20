import { pb } from '$lib/pocketbase';

export async function createRetryJob(userId: string, provider: string, key: string) {
	try {
		await pb.collection('jobs').create({
			user: userId,
			type: 'retry_validation',
			payload: { provider, key },
			status: 'pending'
		});
	} catch (e) {
		console.error("Failed to create job", e);
	}
}

export async function processJobs() {
	// This would be called by a cron or worker
	console.log("Processing jobs...");
}
