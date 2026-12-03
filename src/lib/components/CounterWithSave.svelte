<script lang="ts">
    import { onMount } from "svelte";

    let count: null | number = $state(null);
    const uid = $props.id();

    $effect(() => {
        const url = window.location.href;
        const key = `counter-${url}-${uid}`;

        if (count !== null) {
            localStorage.setItem(key, count.toString());
        }
    });

    onMount(() => {
        const url = window.location.href;
        const key = `counter-${url}-${uid}`;

        const localCount = localStorage?.getItem(key);

        if (localCount === null && count === null) {
            count = 0;
        } else if (localCount && +localCount !== count) {
            count = +localCount;
        }
    });
</script>

{#if count !== null}
    <button onclick={() => count++}>
        clicks: {count}
    </button>
    <button onclick={() => (count = 0)}>Clear Counter</button>
{:else}
    Loading...
{/if}
