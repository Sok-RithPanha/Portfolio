<script lang="ts">
	import Menu from 'lucide-svelte/icons/menu';
	import Moon from 'lucide-svelte/icons/moon';
	import Sun from 'lucide-svelte/icons/sun';
	import X from 'lucide-svelte/icons/x';
	import { navItems, ui, type Lang } from '#lib/data/portfolio.ts';
	import { getI18n } from '#lib/i18n.svelte.ts';
	import { toggleTheme } from '#lib/theme.ts';

	const i18n = getI18n();
	const langs: { code: Lang; label: string }[] = [
		{ code: 'ja', label: '日本語' },
		{ code: 'en', label: 'EN' }
	];

	let open = $state(false);
	let active = $state('intro');

	// Highlight the nav item for the section currently in the middle of the viewport.
	$effect(() => {
		const sections = navItems
			.map((item) => document.getElementById(item.id))
			.filter((el): el is HTMLElement => el !== null);
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) active = entry.target.id;
				}
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	});
</script>

<header class="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
	<div class="wrap flex h-16 items-center justify-between gap-4">
		<a
			href="#intro"
			class="shrink-0 text-base font-bold tracking-tight"
			aria-label={i18n.t(ui.home)}
		>
			Sok RithPanha
		</a>

		<nav class="hidden md:block" aria-label={i18n.t(ui.mainNav)}>
			<ul class="flex items-center gap-1">
				{#each navItems as item (item.id)}
					<li>
						<a
							href={`#${item.id}`}
							aria-current={active === item.id ? 'true' : undefined}
							class="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-ink aria-[current=true]:text-ink {active ===
							item.id
								? 'text-ink underline decoration-ai decoration-2 underline-offset-8'
								: 'text-muted'}"
						>
							{i18n.t(item.label)}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="flex items-center gap-2">
			<div
				class="flex rounded-lg border border-line-strong p-0.5"
				role="group"
				aria-label={i18n.t(ui.language)}
			>
				{#each langs as lang (lang.code)}
					<button
						type="button"
						lang={lang.code}
						aria-pressed={i18n.lang === lang.code}
						onclick={() => i18n.set(lang.code)}
						class="min-h-9 min-w-11 cursor-pointer rounded-md px-2.5 text-sm font-semibold transition-colors {i18n.lang ===
						lang.code
							? 'bg-ai text-on-ai'
							: 'text-muted hover:text-ink'}"
					>
						{lang.label}
					</button>
				{/each}
			</div>

			<button
				type="button"
				onclick={toggleTheme}
				aria-label={i18n.t(ui.theme)}
				class="grid size-10 cursor-pointer place-items-center rounded-lg border border-line-strong text-muted transition-colors hover:text-ink"
			>
				<Moon class="size-[1.15rem] dark:hidden" aria-hidden="true" />
				<Sun class="hidden size-[1.15rem] dark:block" aria-hidden="true" />
			</button>

			<button
				type="button"
				onclick={() => (open = !open)}
				aria-expanded={open}
				aria-controls="mobile-nav"
				aria-label={open ? i18n.t(ui.menuClose) : i18n.t(ui.menuOpen)}
				class="grid size-10 cursor-pointer place-items-center rounded-lg border border-line-strong text-muted hover:text-ink md:hidden"
			>
				{#if open}
					<X class="size-5" aria-hidden="true" />
				{:else}
					<Menu class="size-5" aria-hidden="true" />
				{/if}
			</button>
		</div>
	</div>

	{#if open}
		<nav
			id="mobile-nav"
			class="border-t border-line bg-paper md:hidden"
			aria-label={i18n.t(ui.mainNav)}
		>
			<ul class="wrap py-2">
				{#each navItems as item (item.id)}
					<li>
						<a
							href={`#${item.id}`}
							onclick={() => (open = false)}
							class="block border-b border-line py-3.5 text-base font-medium last:border-b-0 {active ===
							item.id
								? 'text-ai'
								: ''}"
						>
							{i18n.t(item.label)}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</header>
