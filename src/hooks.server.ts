import { auth } from '$lib/server/auth';
import { redirect, type Handle } from '@sveltejs/kit';

/**
 * Protected routes configuration
 * Add route prefixes that require authentication
 */
const protectedRoutes = ['/dashboard'];

export const handle: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({
		headers: event.request.headers
	});

	event.locals.user = session?.user ?? null;
	event.locals.session = session?.session ?? null;

	// Check if the current route requires authentication
	const isProtectedRoute = protectedRoutes.some((route) =>
		event.route.id?.startsWith(route)
	);

	if (isProtectedRoute && !session) {
		throw redirect(302, '/');
	}

	return resolve(event);
};
