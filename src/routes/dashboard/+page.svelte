<script lang="ts">
	import { signOut } from '$lib/auth-client';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { data } = $props();
</script>

<div class="page-wrapper">
	<Header {data} />

	<main class="main">
		<section class="protected-section">
			<div class="container">
				<div class="protected-card card">
					<div class="card-body">
						<div class="protected-header">
							<span class="protected-badge">Authenticated</span>
							<h1>Dashboard</h1>
						</div>

						<div class="user-section">
							<div class="user-profile">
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
								<div class="user-info">
									<h2>{data.user.name ?? 'User'}</h2>
									<p class="user-email">{data.user.email ?? 'No email'}</p>
								</div>
							</div>
						</div>

						<div class="info-section">
							<h3>Account Details</h3>
							<div class="info-grid">
								<div class="info-item">
									<span class="info-label">User ID</span>
									<code class="info-value">{data.user.id}</code>
								</div>
								<div class="info-item">
									<span class="info-label">Member Since</span>
									<span class="info-value">
										{new Date(data.user.createdAt).toLocaleDateString()}
									</span>
								</div>
								{#if data.session?.expiresAt}
									<div class="info-item">
										<span class="info-label">Session Expires</span>
										<span class="info-value">
											{new Date(data.session.expiresAt).toLocaleString()}
										</span>
									</div>
								{/if}
							</div>
						</div>

						<div class="actions-section">
							<a href="/" class="btn btn-secondary">Back to Home</a>
							<button class="btn btn-danger" onclick={() => signOut()}>
								Sign Out
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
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

	.protected-section {
		padding: var(--spacing-3xl) 0;
		width: 100%;
	}

	.protected-card {
		max-width: 640px;
		margin: 0 auto;
		box-shadow: var(--shadow-lg);
	}

	.protected-card .card-body {
		padding: var(--spacing-2xl);
	}

	.protected-header {
		text-align: center;
		margin-bottom: var(--spacing-lg);
		padding-bottom: var(--spacing-lg);
		border-bottom: 1px solid var(--color-border-light);
	}

	.protected-badge {
		display: inline-block;
		padding: var(--spacing-xs) var(--spacing-md);
		background-color: var(--color-success-light, #dcfce7);
		color: var(--color-success);
		font-size: 0.75rem;
		font-weight: 600;
		border-radius: var(--radius-full);
		margin-bottom: var(--spacing-sm);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.protected-header h1 {
		font-size: 1.75rem;
		font-weight: 700;
		margin: 0;
		color: var(--color-text-primary);
	}

	.user-section {
		margin-bottom: var(--spacing-lg);
	}

	.user-profile {
		display: flex;
		align-items: center;
		gap: var(--spacing-lg);
		padding: var(--spacing-lg);
		background-color: var(--color-background);
		border-radius: var(--radius-lg);
	}

	.avatar-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: var(--color-primary);
		color: white;
		font-size: 1.5rem;
		font-weight: 600;
	}

	.user-info h2 {
		font-size: 1.25rem;
		margin-bottom: var(--spacing-xs);
	}

	.user-email {
		color: var(--color-text-muted);
		font-size: 0.875rem;
	}

	.info-section {
		margin-bottom: var(--spacing-lg);
	}

	.info-section h3 {
		font-size: 0.875rem;
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: var(--spacing-md);
	}

	.info-grid {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-md);
	}

	.info-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: var(--spacing-sm) 0;
		border-bottom: 1px solid var(--color-border-light);
	}

	.info-item:last-child {
		border-bottom: none;
	}

	.info-label {
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.info-value {
		font-weight: 500;
		color: var(--color-text-primary);
		font-size: 0.875rem;
	}

	code.info-value {
		font-family: monospace;
		background-color: var(--color-background);
		padding: var(--spacing-xs) var(--spacing-sm);
		border-radius: var(--radius-sm);
		font-size: 0.8125rem;
	}

	.actions-section {
		display: flex;
		justify-content: space-between;
		gap: var(--spacing-md);
		padding-top: var(--spacing-lg);
		border-top: 1px solid var(--color-border-light);
	}

	.btn-secondary {
		background-color: var(--color-background);
		color: var(--color-text-primary);
		border: 1px solid var(--color-border);
	}

	.btn-secondary:hover {
		background-color: var(--color-border-light);
	}

	@media (max-width: 640px) {
		.protected-card .card-body {
			padding: var(--spacing-xl);
		}

		.user-profile {
			flex-direction: column;
			text-align: center;
		}

		.info-item {
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-xs);
		}

		.actions-section {
			flex-direction: column;
		}

		.actions-section .btn {
			width: 100%;
		}
	}
</style>
