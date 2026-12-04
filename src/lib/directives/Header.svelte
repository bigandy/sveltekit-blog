<script>
    let { label } = $props();
</script>

<h2>
    {#if label}
        {@render label()}
    {/if}
</h2>

<style>
    h2 {
        --background: var(--header-color, green);
        background: var(--background);
        color: white;
    }
</style>
