<script lang="ts">
	import { signOut } from '$lib/auth-client';
	import AuthIcon from './icons/AuthIcon.svelte';

	let { data } = $props();
</script>

<header class="header">
	<div class="container header-inner">
		<a href="/" class="logo">
			<AuthIcon size={26} />
			<span class="logo-text">SvelteKit Authentication</span>
		</a>

		<nav class="nav">
			{#if data?.user}
				<div class="user-menu">
					{#if data.user.image}
						<img
							src={data.user.image}
							alt={data.user.name ?? 'User avatar'}
							class="avatar avatar-sm"
						/>
					{/if}
					<span class="user-name">{data.user.name}</span>
					<button class="btn btn-secondary btn-sm" onclick={() => signOut()}>
						Sign Out
					</button>
				</div>
			{/if}
		</nav>
	</div>
</header>

<style>
	.header {
		background-color: var(--color-surface);
		border-bottom: 1px solid var(--color-border);
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 64px;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		color: var(--color-text-primary);
		font-weight: 600;
		font-size: 1.125rem;
		text-decoration: none;
	}

	.logo:hover {
		color: var(--color-primary);
	}

	.logo-text {
		display: inline-block;
	}

	.nav {
		display: flex;
		align-items: center;
		gap: var(--spacing-md);
	}

	.user-menu {
		display: flex;
		align-items: center;
		gap: var(--spacing-md);
	}

	.user-name {
		font-weight: 500;
		color: var(--color-text-primary);
		font-size: 0.9375rem;
	}

	@media (max-width: 480px) {
		.user-name {
			display: none;
		}
	}
</style>
