<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		href,
		class: className = '',
		children
	}: { href: string; class?: string; children: Snippet } = $props();
</script>

<!--
	External URLs come from src/lib/data/portfolio.ts, so `resolve()` (for in-app routes) does not apply.
	This is the only place external links are rendered.
-->
<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
<a {href} class={className} target="_blank" rel="noopener noreferrer">
	{@render children()}
</a>
