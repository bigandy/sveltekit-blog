<script lang="ts">
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<a href="/blog">&larr; Blog</a>

{@render children()}
