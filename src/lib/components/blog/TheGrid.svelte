<script lang="ts">
    interface Props {
        columns?: number;
        style?: string;
    }

    const { columns = 2, style, children } = $props();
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
