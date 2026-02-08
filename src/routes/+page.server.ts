import { env } from '$env/dynamic/private';
import type { PageServerLoad } from './$types';

/**
 * Check which OAuth providers have credentials configured
 */
export const load: PageServerLoad = async () => {
	const enabledProviders = [
		{
			id: 'github',
			name: 'GitHub',
			enabled: !!(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET)
		},
		{
			id: 'google',
			name: 'Google',
			enabled: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET)
		},
		{
			id: 'discord',
			name: 'Discord',
			enabled: !!(env.DISCORD_CLIENT_ID && env.DISCORD_CLIENT_SECRET)
		},
		{
			id: 'slack',
			name: 'Slack',
			enabled: !!(env.SLACK_CLIENT_ID && env.SLACK_CLIENT_SECRET)
		},
		{
			id: 'vercel',
			name: 'Vercel',
			enabled: !!(env.VERCEL_CLIENT_ID && env.VERCEL_CLIENT_SECRET)
		}
	].filter(p => p.enabled);

	return {
		authProviders: enabledProviders
	};
};
