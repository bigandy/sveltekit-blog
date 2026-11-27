<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

{#each data.posts as post}
	<a href="/blog/{post._meta.path}">
		<article>
			<h2>{post.title}</h2>
			<time datetime={post.date}>{post.date}</time>
			{#if post.description}
				<p>{post.description}</p>
			{/if}
		</article>
	</a>
{/each}
