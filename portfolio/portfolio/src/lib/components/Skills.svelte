<script lang="ts">
	import Brain from 'lucide-svelte/icons/brain';
	import Cloud from 'lucide-svelte/icons/cloud';
	import LayoutDashboard from 'lucide-svelte/icons/layout-dashboard';
	import Server from 'lucide-svelte/icons/server';
	import { skillGroups, ui, type SkillIcon } from '#lib/data/portfolio.ts';
	import { getI18n } from '#lib/i18n.svelte.ts';
	import SectionHeading from './SectionHeading.svelte';

	const i18n = getI18n();

	// Every lucide icon shares one component type.
	const icons: Record<SkillIcon, typeof Server> = {
		frontend: LayoutDashboard,
		backend: Server,
		cloud: Cloud,
		ai: Brain
	};
</script>

<section id="skills" class="border-t border-line bg-surface py-20 md:py-28">
	<div class="wrap">
		<SectionHeading
			id="skills-title"
			title={i18n.t(ui.skills.title)}
			lead={i18n.t(ui.skills.lead)}
		/>

		<ul class="border-b border-line">
			{#each skillGroups as group (group.id)}
				{@const Icon = icons[group.icon]}
				<li class="grid gap-4 border-t border-line py-7 md:grid-cols-[17rem_1fr] md:gap-10">
					<div>
						<h3 class="flex items-center gap-2.5 text-lg font-bold">
							<Icon class="size-5 text-ai" />
							{i18n.t(group.name)}
						</h3>
						<p class="mt-2 text-sm text-muted">{i18n.t(group.note)}</p>
					</div>
					<ul class="flex flex-wrap content-start gap-2.5" aria-label={i18n.t(group.name)}>
						{#each group.skills as skill (skill)}
							<li
								class="rounded-lg border border-line-strong bg-paper px-3.5 py-1.5 text-[0.9375rem] font-medium"
							>
								{skill}
							</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ul>
	</div>
</section>
