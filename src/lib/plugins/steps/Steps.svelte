<script>
	// safari drops the list role of a list without markers, which the stylesheet removes
	/** @type {{ label?: import('svelte').Snippet, children?: import('svelte').Snippet, color?: string }} */
	let { label, children, color } = $props();
</script>

{#if label}<p class="steps-label">{@render label()}</p>{/if}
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
</style>
