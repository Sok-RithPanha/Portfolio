<script lang="ts">
	import '@fontsource-variable/noto-sans-jp';
	import '@fontsource-variable/plus-jakarta-sans';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/Footer.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import { site, ui } from '#lib/data/portfolio.ts';
	import { setI18n } from '#lib/i18n.svelte.ts';
	import type { LayoutProps } from './$types';
	import { onMount } from 'svelte';

	let { data, children }: LayoutProps = $props();

	// The language comes from a cookie and never changes through navigation,
	// so reading it once is intentional.
	// svelte-ignore state_referenced_locally
	const i18n = setI18n(data.lang);

	onMount(() => {
		let frame = 0;
		const updateScrollProgress = () => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
				const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
				document.documentElement.style.setProperty('--scroll-progress', `${progress}%`);
				frame = 0;
			});
		};

		window.addEventListener('scroll', updateScrollProgress, { passive: true });
		updateScrollProgress();

		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const revealTargets = document.querySelectorAll(
			'main > section, main article, main dl, main [class*="border-t"]'
		);

		if (reduceMotion) {
			revealTargets.forEach((target) => target.classList.add('scroll-reveal-ready'));
			return () => {
				window.removeEventListener('scroll', updateScrollProgress);
				if (frame) cancelAnimationFrame(frame);
			};
		}

		revealTargets.forEach((target, index) => {
			target.classList.add('scroll-reveal');
			target.setAttribute('style', `--reveal-delay:${Math.min(index % 4, 3) * 70}ms`);
		});

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('scroll-reveal-ready');
						observer.unobserve(entry.target);
					}
				}
			},
			{ rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
		);

		revealTargets.forEach((target) => observer.observe(target));
		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', updateScrollProgress);
			if (frame) cancelAnimationFrame(frame);
		};
	});
</script>

<svelte:head>
	<title>{i18n.t(site.title)}</title>
	<meta name="description" content={i18n.t(site.description)} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={i18n.t(site.title)} />
	<meta property="og:description" content={i18n.t(site.description)} />
	<link rel="icon" href={favicon} />
</svelte:head>

<a
	href="#main"
	class="sr-only z-50 rounded-md bg-ai px-4 py-2 font-semibold text-on-ai focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
>
	{i18n.t(ui.skip)}
</a>

<div class="scroll-progress" aria-hidden="true"></div>
<Navbar />
<main id="main">
	{@render children()}
</main>
<Footer />
