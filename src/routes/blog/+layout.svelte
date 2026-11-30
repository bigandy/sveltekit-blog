<script lang="ts">
	import favicon from "#lib/assets/favicon.svg";

	import type { LayoutProps } from "./$types";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Blog</title>
</svelte:head>

<main>
	<h1>Blog</h1>

	{@render children()}
</main>

<style>
	main {
		max-inline-size: 700px;
		margin-inline: auto;
	}
</style>
