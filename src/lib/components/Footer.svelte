<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="container footer-inner">
		<p class="copyright">
			&copy; {currentYear} SvelteKit Authentication Demo. Built with
			<a href="https://svelte.dev/docs/kit" target="_blank" rel="noopener noreferrer">SvelteKit</a>
			and
			<a href="https://www.better-auth.com" target="_blank" rel="noopener noreferrer">Better Auth</a>
		</p>
		<nav class="footer-nav">
			<a href="https://github.com/TencentEdgeOne/sveltekit-better-auth-template" target="_blank" rel="noopener noreferrer">
				GitHub Repository
			</a>
		</nav>
	</div>
</footer>

<style>
	.footer {
		background-color: var(--color-surface);
		border-top: 1px solid var(--color-border);
		padding: var(--spacing-xl) 0;
		margin-top: auto;
	}

	.footer-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: var(--spacing-md);
	}

	.copyright {
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.copyright a {
		color: var(--color-text-secondary);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.copyright a:hover {
		color: var(--color-primary);
	}

	.footer-nav {
		display: flex;
		gap: var(--spacing-lg);
	}

	.footer-nav a {
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.footer-nav a:hover {
		color: var(--color-primary);
	}

	@media (max-width: 640px) {
		.footer-inner {
			flex-direction: column;
			text-align: center;
		}
	}
</style>
