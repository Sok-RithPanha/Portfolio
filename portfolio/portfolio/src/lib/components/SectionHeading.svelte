<script lang="ts">
	let { id, title, lead }: { id: string; title: string; lead?: string } = $props();
</script>

<header class="mb-10 max-w-2xl md:mb-14">
	<h2 {id} class="text-3xl font-bold sm:text-4xl">{title}</h2>
	{#if lead}
		<p class="mt-3 text-muted">{lead}</p>
	{/if}
</header>
