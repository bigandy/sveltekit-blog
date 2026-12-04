<!-- <script>
    // safari drops the list role of a list without markers, which the stylesheet removes
    /** @type {{ label?: import('svelte').Snippet, children?: import('svelte').Snippet, color?: string }} */
    let { label, children, color } = $props();
</script>

<ol
    class="steps"
    role="list"
    style={color ? `--step-color: ${color}` : undefined}
>
    {@render children?.()}
</ol>

<style>
    ol {
        padding: 0;
        list-style: " ";
        display: grid;
        gap: 1rem;
        margin-block-end: 2rem;
    }
</style> -->

<script lang="ts">
    import { onMount } from "svelte";
    import "./lite-yt-embed.css";

    onMount(async () => {
        await import("./lite-yt-embed.js");
    });

    interface Props {
        columns?: number;
        style?: string;
    }

    const { columns = 2, style, children } = $props();
    // $inspect(children());
</script>

<container>
    <the-grid class="the-grid" {style}>
        {@render children()}
    </the-grid>
</container>

<style>
    @scope (container) {
        the-grid {
            display: grid;
            gap: --fb-spacing(2);
            gap: --spacing(2);
            margin-block: --fb-spacing(2);
            margin-block: --spacing(2);
            rule: 1px solid;
            rule-break: intersection;
            column-rule-visibility-items: between;

            @media (max-width: 500px) {
                grid-template-columns: 1fr !important;
            }
        }
    }
</style>
