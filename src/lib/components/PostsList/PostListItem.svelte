<script lang="ts">
    const { post } = $props();
</script>

<a href="/blog/{post._meta.path}">
    <article>
        <h2>{post.title}</h2>
        <time datetime={post.date}>{post.date}</time>
        {#if post.description}
            <p>{post.description}</p>
        {/if}
    </article>
</a>
