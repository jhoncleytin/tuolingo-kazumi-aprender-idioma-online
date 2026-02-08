import { createAuthClient } from 'better-auth/svelte';
import { goto, invalidateAll } from '$app/navigation';

export const authClient = createAuthClient();

/**
 * Sign in with a social provider
 * @param provider - The provider id (e.g., 'github', 'google')
 * @param callbackURL - URL to redirect after successful login (default: '/')
 */
export const signIn = (provider: string, callbackURL: string = '/') => {
	authClient.signIn.social({
		provider,
		callbackURL
	});
};

/**
 * Sign out the current user
 * @param redirectURL - URL to redirect after sign out (default: '/')
 */
export const signOut = (redirectURL: string = '/') => {
	authClient.signOut({
		fetchOptions: {
			onSuccess: async () => {
				await invalidateAll();
				goto(redirectURL);
			}
		}
	});
};
