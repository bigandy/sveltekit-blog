<script>
	/** @type {{ label?: import('svelte').Snippet, children?: import('svelte').Snippet }} */
	let { label, children } = $props();
</script>

<li class="step">
	<div class="step-title">{@render label?.()}</div>
	<div class="step-body">{@render children?.()}</div>
</li>

<style>
	li {
		padding: 1rem;
		border: 1px solid;
		position: relative;
		display: flex;
		gap: 1rem;
		counter-increment: chapter-count;
		align-content: start;

		div {
			display: inline-block;
		}

		&::before {
			background: white;
			content: counter(chapter-count);
			border-radius: calc(Infinity * 1px);
			border: 1px solid;
			padding: 1em;
			font-size: 200%;
			width: max-content;
			aspect-ratio: 1/1;
			line-height: 0;
			font-weight: bold;
			display: inline-grid;
			place-content: center;
			background-color: blueviolet;
			color: white;
		}
	}
</style>
