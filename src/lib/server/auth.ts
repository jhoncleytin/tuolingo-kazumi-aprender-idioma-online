import { betterAuth } from 'better-auth';
import { env } from '$env/dynamic/private';

export const auth = betterAuth({
	secret: env.BETTER_AUTH_SECRET,
	socialProviders: {
		github: {
			clientId: env.GITHUB_CLIENT_ID as string,
			clientSecret: env.GITHUB_CLIENT_SECRET as string,
		},
		google: {
			clientId: env.GOOGLE_CLIENT_ID as string,
			clientSecret: env.GOOGLE_CLIENT_SECRET as string,
		},
		discord: {
			clientId: env.DISCORD_CLIENT_ID as string,
			clientSecret: env.DISCORD_CLIENT_SECRET as string,
		},
		slack: {
			clientId: env.SLACK_CLIENT_ID as string,
			clientSecret: env.SLACK_CLIENT_SECRET as string,
		},
		vercel: {
			clientId: env.VERCEL_CLIENT_ID as string,
			clientSecret: env.VERCEL_CLIENT_SECRET as string,
		}
	},
});
