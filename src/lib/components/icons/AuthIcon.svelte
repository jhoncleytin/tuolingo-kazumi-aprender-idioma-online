<script lang="ts">
	interface Props {
		size?: number;
	}

	let { size = 28 }: Props = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	xmlns="http://www.w3.org/2000/svg"
	aria-hidden="true"
	class="auth-icon"
>
	<!-- Shield with keyhole -->
	<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
	<circle cx="12" cy="10" r="2" />
	<path d="M12 12v3" />
</svg>

<style>
	.auth-icon {
		color: var(--color-primary);
	}
</style>
