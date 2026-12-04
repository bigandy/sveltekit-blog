<script lang="ts">
    import { onMount } from "svelte";
    import "./lite-yt-embed.css";

    onMount(async () => {
        await import("./lite-yt-embed.js");
    });

    interface Props {
        columns?: number;
        title?: string;
        children: any;
    }

    const { columns = 2, children, title }: Props = $props();
</script>

<container>
    {#if title}
        <h2>{title}</h2>
    {/if}
    <the-grid class="the-grid" style={`--columns: ${columns}`}>
        {@render children()}
    </the-grid>
</container>

<style>
    @function --spacing(--multiplier) {
        result: calc(var(--multiplier) * 1rem);
    }

    the-grid {
        display: grid;
        gap: --spacing(2);
        margin-block: --spacing(2);
        rule: 1px solid;
        rule-break: intersection;
        column-rule-visibility-items: between;
        grid-template-columns: repeat(var(--cols), 1fr);

        --cols: var(--override, var(--columns));

        @media (max-width: 600px) {
            --override: 1;
        }
    }
</style>
