<script lang="ts">
	import { ui } from '#lib/data/portfolio.ts';
	import { getI18n } from '#lib/i18n.svelte.ts';

	const i18n = getI18n();
	const year = new Date().getFullYear();
</script>

<footer class="border-t border-line py-10 text-sm text-muted">
	<div class="wrap flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
		<p>© {year} Sok RithPanha. {i18n.t(ui.footer.rights)}</p>
		<p>{i18n.t(ui.footer.built)}</p>
	</div>
</footer>
