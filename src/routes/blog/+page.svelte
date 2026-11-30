<script lang="ts">
	import type { PageProps } from "./$types";
	import PostsList from "#lib/components/PostsList/PostsList.svelte";
	let { data }: PageProps = $props();
</script>

<PostsList posts={data.posts} />
