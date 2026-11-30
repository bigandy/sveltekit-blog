<script lang="ts">
    let { posts } = $props();

    import PostListItem from "./PostListItem.svelte";
</script>

{#each posts as post}
    <PostListItem {post} />
{/each}
