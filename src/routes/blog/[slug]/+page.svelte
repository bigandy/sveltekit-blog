<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Blog - {data.post.title}</title>
</svelte:head>

<article>
	<header>
		<h1>{data.post.title}</h1>
	</header>

	{#if data.Post}
		{@render data.Post()}
	{:else}
		<div>{@html data.post.html}</div>
	{/if}
</article>
