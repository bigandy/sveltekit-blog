<script>
	/** @type {{ label?: import('svelte').Snippet, children?: import('svelte').Snippet }} */
	let { label, children } = $props();
</script>

<li class="step">
	<div>
		{@render label?.()}
		{@render children?.()}
	</div>
</li>

<style>
	li {
		display: flex;
		gap: 1rem;
		counter-increment: chapter-count;
		align-content: start;

		&::before {
			background: white;
			content: counter(chapter-count);
			border-radius: calc(Infinity * 1px);
			border: 1px solid;
			padding: 1em;
			font-size: 100%;
			width: max-content;
			aspect-ratio: 1/1;
			line-height: 0;
			font-weight: bold;
			display: inline-grid;
			place-content: center;
			background-color: var(--step-color, blueviolet);
			color: white;
		}
	}

	:global li {
		h1,
		h2,
		p {
			margin: 0;
		}
	}
</style>
