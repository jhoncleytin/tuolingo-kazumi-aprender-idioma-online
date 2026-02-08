<script lang="ts">
	import GitHubIcon from './icons/GitHubIcon.svelte';
	import GoogleIcon from './icons/GoogleIcon.svelte';
	import DiscordIcon from './icons/DiscordIcon.svelte';
	import SlackIcon from './icons/SlackIcon.svelte';
	import VercelIcon from './icons/VercelIcon.svelte';

	interface Props {
		providerId: string;
		providerName: string;
		onclick: () => void;
	}

	let { providerId, providerName, onclick }: Props = $props();

	// Map provider IDs to icon components and sizes
	const iconComponents: Record<string, typeof GitHubIcon> = {
		github: GitHubIcon,
		google: GoogleIcon,
		discord: DiscordIcon,
		slack: SlackIcon,
		vercel: VercelIcon
	};

	// GitHub icon needs to be slightly larger due to its filled style
	const iconSizes: Record<string, number> = {
		github: 22,
		google: 20,
		discord: 22,
		slack: 22,
		vercel: 20
	};

	const IconComponent = $derived(iconComponents[providerId]);
	const iconSize = $derived(iconSizes[providerId] ?? 20);
</script>

<button
	class="provider-btn"
	{onclick}
	type="button"
>
	{#if IconComponent}
		<span class="provider-icon">
			<IconComponent size={iconSize} />
		</span>
	{/if}
	<span class="provider-text">Continue with {providerName}</span>
</button>

<style>
	.provider-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--spacing-md);
		width: 100%;
		padding: var(--spacing-md) var(--spacing-lg);
		font-size: 0.9375rem;
		font-weight: 500;
		line-height: 1.5;
		border-radius: var(--radius-md);
		border: 1px solid var(--color-border);
		background-color: white;
		color: var(--color-text-primary);
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			box-shadow var(--transition-fast),
			transform var(--transition-fast);
	}

	.provider-btn:hover {
		transform: translateY(-1px);
		box-shadow: var(--shadow-md);
		background-color: #f8f9fa;
	}

	.provider-btn:active {
		transform: translateY(0);
	}

	.provider-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.provider-text {
		flex: 1;
		text-align: center;
	}
</style>
