<script lang="ts">
	import { onMount } from 'svelte';
	import { flip } from 'svelte/animate';
	import { fade } from 'svelte/transition';
	import ArrowUpRight from 'lucide-svelte/icons/arrow-up-right';
	import { projectCategories, projects, ui, type ProjectCategory } from '#lib/data/portfolio.ts';
	import { getI18n } from '#lib/i18n.svelte.ts';
	import BrandIcon from './BrandIcon.svelte';
	import ExternalLink from './ExternalLink.svelte';
	import SectionHeading from './SectionHeading.svelte';

	const i18n = getI18n();

	type Filter = 'all' | ProjectCategory;

	// Only offer filters that at least one project uses.
	const usedCategories = (Object.keys(projectCategories) as ProjectCategory[]).filter((category) =>
		projects.some((project) => project.categories.includes(category))
	);

	let filter = $state<Filter>('all');
	let reduceMotion = $state(false);

	const visible = $derived(
		filter === 'all'
			? projects
			: projects.filter((project) => project.categories.includes(filter as ProjectCategory))
	);

	onMount(() => {
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<section id="projects" class="py-20 md:py-28">
	<div class="wrap">
		<SectionHeading
			id="projects-title"
			title={i18n.t(ui.projects.title)}
			lead={i18n.t(ui.projects.lead)}
		/>

		<div class="mb-8 flex flex-wrap gap-2" role="group" aria-label={i18n.t(ui.projects.filter)}>
			{#each ['all', ...usedCategories] as const as option (option)}
				<button
					type="button"
					aria-pressed={filter === option}
					onclick={() => (filter = option)}
					class="min-h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors {filter ===
					option
						? 'border-ai bg-ai text-on-ai'
						: 'border-line-strong text-muted hover:border-ink hover:text-ink'}"
				>
					{option === 'all' ? i18n.t(ui.projects.all) : i18n.t(projectCategories[option])}
				</button>
			{/each}
		</div>

		<ul class="grid grid-cols-1 gap-5 md:grid-cols-2">
			{#each visible as project (project.id)}
				<li
					animate:flip={{ duration: reduceMotion ? 0 : 240 }}
					in:fade={{ duration: reduceMotion ? 0 : 200 }}
					out:fade={{ duration: reduceMotion ? 0 : 100 }}
					class="flex min-w-0"
				>
					<article
						class="flex w-full min-w-0 flex-col rounded-2xl border border-line bg-surface p-6 break-words transition-colors hover:border-line-strong sm:p-7"
					>
						<h3 class="text-xl font-bold">{i18n.t(project.title)}</h3>

						<p class="mt-3 text-sm">
							<span class="font-semibold text-ai">{i18n.t(ui.projects.role)}</span>
							<span class="text-muted"> {i18n.t(project.role)}</span>
						</p>

						<p class="mt-4 grow text-[0.9375rem]">{i18n.t(project.description)}</p>

						<ul class="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
							{#each project.stack as tech (tech)}
								<li class="rounded-md bg-ai/10 px-2.5 py-1 text-[0.8125rem] font-medium text-ink">
									{tech}
								</li>
							{/each}
						</ul>

						{#if project.liveUrl || project.githubUrl}
							<div class="mt-6 flex flex-wrap gap-3">
								{#if project.liveUrl}
									<ExternalLink href={project.liveUrl} class="btn min-h-10 px-4 btn-primary">
										{i18n.t(ui.projects.live)}
										<ArrowUpRight class="size-4" aria-hidden="true" />
									</ExternalLink>
								{/if}
								{#if project.githubUrl}
									<ExternalLink href={project.githubUrl} class="btn min-h-10 btn-quiet px-4">
										<BrandIcon name="github" class="size-4" />
										{i18n.t(ui.projects.github)}
									</ExternalLink>
								{/if}
							</div>
						{/if}
					</article>
				</li>
			{/each}
		</ul>
	</div>
</section>
