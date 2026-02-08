<script lang="ts">
	import { signIn, signOut } from '$lib/auth-client';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import AuthProviderButton from '$lib/components/AuthProviderButton.svelte';
	
	let { data } = $props();

	// Get enabled providers from server (based on env vars)
	const enabledProviders = $derived(data.authProviders ?? []);
</script>

<div class="page-wrapper">
	<Header {data} />

	<main class="main">
		{#if data?.user}
			<!-- Authenticated User View -->
			<section class="hero hero-centered">
				<div class="container">
					<div class="welcome-card card">
						<div class="card-body">
							<div class="welcome-header">
								{#if data.user.image}
									<img
										src={data.user.image}
										alt={data.user.name ?? 'User avatar'}
										class="avatar avatar-lg"
									/>
								{:else}
									<div class="avatar avatar-lg avatar-placeholder">
										{data.user.name?.charAt(0) ?? 'U'}
									</div>
								{/if}
								<h2>Welcome, {data.user.name ?? 'User'}!</h2>
								<p class="welcome-description">
									You are now signed in. Explore the protected areas of the application.
								</p>
							</div>

							<div class="welcome-actions">
								<a href="/dashboard" class="btn btn-primary btn-lg">
									Go to Dashboard
								</a>
								<button class="btn btn-outline btn-lg" onclick={() => signOut()}>
									Sign Out
								</button>
							</div>
						</div>
					</div>
				</div>
			</section>
		{:else}
			<!-- Guest View -->
			<section class="hero hero-centered">
				<div class="container">
					<div class="login-card card">
						<div class="card-body">
							<div class="login-header">
								<span class="hero-badge">SvelteKit + Better Auth</span>
								<h1 class="login-title">Welcome</h1>
								<p class="login-description">
									Sign in to continue to your account
								</p>
							</div>

							<div class="auth-providers">
								{#each enabledProviders as provider (provider.id)}
									<AuthProviderButton
										providerId={provider.id}
										providerName={provider.name}
										onclick={() => signIn(provider.id, '/dashboard')}
									/>
								{/each}
							</div>

							{#if enabledProviders.length === 0}
								<p class="no-providers">
									No authentication providers configured. Please check your environment variables.
								</p>
							{/if}

							<div class="login-footer">
								<p class="terms-text">
									By signing in, you agree to our Terms of Service and Privacy Policy.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>
		{/if}
	</main>

	<Footer />
</div>

<style>
	.page-wrapper {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.main {
		flex: 1;
		display: flex;
		align-items: center;
	}

	/* Hero Section */
	.hero {
		padding: var(--spacing-3xl) 0;
		width: 100%;
	}

	.hero-centered {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.hero-badge {
		display: inline-block;
		padding: var(--spacing-xs) var(--spacing-md);
		background-color: var(--color-primary-light);
		color: var(--color-primary);
		font-size: 0.75rem;
		font-weight: 500;
		border-radius: var(--radius-full);
		margin-bottom: var(--spacing-lg);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	/* Login Card */
	.login-card {
		max-width: 420px;
		margin: 0 auto;
		box-shadow: var(--shadow-lg);
	}

	.login-card .card-body {
		padding: var(--spacing-2xl);
	}

	.login-header {
		text-align: center;
		margin-bottom: var(--spacing-xl);
	}

	.login-title {
		font-size: 1.75rem;
		font-weight: 700;
		margin-bottom: var(--spacing-xs);
		color: var(--color-text-primary);
	}

	.login-description {
		font-size: 0.9375rem;
		color: var(--color-text-muted);
	}

	/* Auth Providers */
	.auth-providers {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-md);
		margin-bottom: var(--spacing-lg);
	}

	.no-providers {
		text-align: center;
		color: var(--color-text-muted);
		font-size: 0.875rem;
		padding: var(--spacing-lg);
		background-color: var(--color-background);
		border-radius: var(--radius-md);
	}

	.login-footer {
		text-align: center;
		padding-top: var(--spacing-lg);
		border-top: 1px solid var(--color-border-light);
	}

	.terms-text {
		font-size: 0.75rem;
		color: var(--color-text-muted);
		line-height: 1.5;
	}

	/* Welcome Card (Authenticated) */
	.welcome-card {
		max-width: 480px;
		margin: 0 auto;
		box-shadow: var(--shadow-lg);
	}

	.welcome-card .card-body {
		padding: var(--spacing-2xl);
	}

	.welcome-header {
		text-align: center;
		margin-bottom: var(--spacing-lg);
	}

	.welcome-header .avatar {
		margin-bottom: var(--spacing-md);
	}

	.welcome-header h2 {
		margin-bottom: var(--spacing-sm);
	}

	.welcome-description {
		color: var(--color-text-muted);
		font-size: 0.9375rem;
	}

	.avatar-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: var(--color-primary);
		color: white;
		font-size: 1.5rem;
		font-weight: 600;
		margin: 0 auto;
	}

	.welcome-actions {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-md);
	}

	.btn-lg {
		padding: var(--spacing-md) var(--spacing-xl);
		font-size: 1rem;
	}

	.btn-outline {
		background-color: transparent;
		color: var(--color-text-primary);
		border: 1px solid var(--color-border);
	}

	.btn-outline:hover {
		background-color: var(--color-background);
	}

	/* Responsive Design */
	@media (max-width: 768px) {
		.login-card .card-body,
		.welcome-card .card-body {
			padding: var(--spacing-xl);
		}
	}

	@media (max-width: 480px) {
		.login-card .card-body,
		.welcome-card .card-body {
			padding: var(--spacing-lg);
		}

		.login-title {
			font-size: 1.5rem;
		}
	}
</style>
