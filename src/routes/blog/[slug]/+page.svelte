<script lang="ts">
	let { data } = $props();
</script>

<article>
	<header>
		<h1>{data.post.title}</h1>
	</header>

	{#if data.Post}
		{@render data.Post()}
	{:else}
		<div>{@html data.post.content}</div>
	{/if}
</article>
