<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>SvelteKit Authentication Demo</title>
	<meta name="description" content="A demo template showcasing SvelteKit with Better Auth authentication" />
</svelte:head>

{@render children()}
