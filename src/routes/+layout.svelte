<script lang="ts">
	import favicon from "#lib/assets/favicon.svg";
	import GlobalNav from "#lib/components/GlobalNav.svelte";

	import "#lib/style/global.css";
	import type { LayoutProps } from "./$types";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Sveltekit Blog</title>
</svelte:head>

<GlobalNav />

{@render children()}
