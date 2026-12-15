<script lang="ts">
	import { education, languages, profile, programs, ui } from '#lib/data/portfolio.ts';
	import { getI18n } from '#lib/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';

	const i18n = getI18n();
	const row = 'grid gap-1 border-t border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6';
</script>

<section id="about" class="border-t border-line bg-surface py-20 md:py-28">
	<div class="wrap">
		<SectionHeading id="about-title" title={i18n.t(ui.about.title)} lead={i18n.t(ui.about.lead)} />

		<dl class="border-b border-line">
			<div class={row}>
				<dt class="text-sm font-semibold text-muted">{i18n.t(ui.about.name)}</dt>
				<dd class="font-semibold">
					{i18n.t(profile.name)}
					<span class="font-normal text-muted">（{i18n.t(profile.altName)}）</span>
				</dd>
			</div>

			<div class={row}>
				<dt class="text-sm font-semibold text-muted">{i18n.t(ui.about.location)}</dt>
				<dd>{i18n.t(profile.location)}</dd>
			</div>

			<div class={row}>
				<dt class="text-sm font-semibold text-muted">{i18n.t(ui.about.education)}</dt>
				<dd>
					{#each education as item (item.school.en)}
						<p class="font-semibold">{i18n.t(item.school)}</p>
						<p>{i18n.t(item.degree)}</p>
						<p class="text-muted">{i18n.t(item.detail)}</p>
					{/each}
				</dd>
			</div>

			<div class={row}>
				<dt class="text-sm font-semibold text-muted">{i18n.t(ui.about.programs)}</dt>
				<dd>
					<ul class="space-y-3">
						{#each programs as program (program.name)}
							<li>
								<p class="font-semibold">{program.name}（{i18n.t(program.country)}）</p>
								<p class="text-muted">{i18n.t(program.kind)}</p>
							</li>
						{/each}
					</ul>
				</dd>
			</div>

			<div class={row}>
				<dt class="text-sm font-semibold text-muted">{i18n.t(ui.about.languages)}</dt>
				<dd>
					<ul class="space-y-3">
						{#each languages as language (language.name.en)}
							<li class="flex flex-wrap items-baseline gap-x-3">
								<span class="min-w-24 font-semibold">{i18n.t(language.name)}</span>
								<span>{i18n.t(language.level)}</span>
								{#if language.note}
									<span class="text-sm text-muted">{i18n.t(language.note)}</span>
								{/if}
							</li>
						{/each}
					</ul>
				</dd>
			</div>
		</dl>
	</div>
</section>
