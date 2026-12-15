<script lang="ts">
	import ArrowDown from 'lucide-svelte/icons/arrow-down';
	import { languages, profile, projects, ui } from '#lib/data/portfolio.ts';
	import { getI18n } from '#lib/i18n.svelte.ts';

	const i18n = getI18n();
	const japanese = languages[2];

	let tiltX = $state(0);
	let tiltY = $state(0);

	function handlePointerMove(event: PointerEvent) {
		const card = event.currentTarget as HTMLElement;
		const rect = card.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width - 0.5;
		const y = (event.clientY - rect.top) / rect.height - 0.5;
		tiltX = y * -10;
		tiltY = x * 12;
	}

	function resetTilt() {
		tiltX = 0;
		tiltY = 0;
	}
</script>

<section id="intro" class="wrap pt-12 pb-16 md:pt-20 md:pb-24">
	<div class="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_22rem] md:gap-10">
		<div class="hero-copy min-w-0 md:max-w-[40rem]">
			<p class="mt-6 text-base font-medium text-muted sm:text-lg">{i18n.t(profile.role)}</p>

			<h1 class="mt-3 text-[clamp(2.25rem,8.5vw,4.75rem)] font-extrabold">
				{i18n.t(profile.name)}
			</h1>
			<p class="mt-2 text-lg font-medium text-muted">{i18n.t(profile.altName)}</p>

			<p class="mt-8 max-w-[36em] text-base text-ink/90 sm:text-[1.0625rem]">
				{i18n.t(profile.pitch)}
			</p>

			<div class="mt-9 flex flex-wrap gap-3">
				<a href="#projects" class="btn btn-primary">
					{i18n.t(ui.hero.ctaProjects)}
					<ArrowDown class="size-4" aria-hidden="true" />
				</a>
				<a href="#contact" class="btn btn-quiet">{i18n.t(ui.hero.ctaContact)}</a>
			</div>
		</div>

		<div class="portrait-stage order-first md:order-none" aria-label={i18n.t(profile.altName)}>
			<div
				class="portrait-card"
				role="img"
				aria-label={i18n.t(profile.altName)}
				style={`--tilt-x:${tiltX}deg;--tilt-y:${tiltY}deg`}
				onpointermove={handlePointerMove}
				onpointerleave={resetTilt}
			>
				<div class="portrait-glow" aria-hidden="true"></div>
				<div class="portrait-frame">
					<img
						src="/Sok_RithPanha_Photo.jpg"
						alt={i18n.t(profile.altName)}
						width="800"
						height="800"
					/>
				</div>
				<div class="portrait-tag" aria-hidden="true">
					<span>FULL-STACK</span>
					<strong>DEV</strong>
				</div>
			</div>
		</div>
	</div>

	<dl
		class="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-7 md:mt-20 md:grid-cols-4"
	>
		<div>
			<dt class="text-sm text-muted">{i18n.t(ui.hero.location)}</dt>
			<dd class="mt-1 font-semibold">{i18n.t(profile.location)}</dd>
		</div>
		<div>
			<dt class="text-sm text-muted">{i18n.t(ui.hero.university)}</dt>
			<dd class="mt-1 font-semibold">{i18n.t(ui.hero.universityShort)}</dd>
		</div>
		<div>
			<dt class="text-sm text-muted">{i18n.t(ui.hero.japanese)}</dt>
			<dd class="mt-1 font-semibold">
				{i18n.t(japanese.level)}
			</dd>
		</div>
		<div>
			<dt class="text-sm text-muted">{i18n.t(ui.hero.projects)}</dt>
			<dd class="mt-1 font-semibold">{projects.length}{i18n.t(ui.hero.projectCountSuffix)}</dd>
		</div>
	</dl>
</section>

<style>
	.portrait-stage {
		position: relative;
		isolation: isolate;
		width: min(78vw, 21rem);
		margin-inline: auto;
		perspective: 1000px;
		animation: portrait-float 7s ease-in-out 1s infinite;
	}

	.portrait-stage::before {
		content: '';
		position: absolute;
		z-index: -1;
		inset: -5% -7% 9%;
		border: 1px solid color-mix(in srgb, var(--ai) 28%, transparent);
		border-radius: 50%;
		transform: rotateX(62deg) rotateZ(0deg);
		animation: portrait-orbit 26s linear infinite;
	}

	.hero-copy > * {
		animation: hero-rise 750ms cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	.hero-copy > :nth-child(1) {
		animation-delay: 80ms;
	}

	.hero-copy > :nth-child(2) {
		animation-delay: 170ms;
	}

	.hero-copy > :nth-child(3) {
		animation-delay: 260ms;
	}

	.hero-copy > :nth-child(4) {
		animation-delay: 350ms;
	}

	.hero-copy > :nth-child(5) {
		animation-delay: 440ms;
	}

	@keyframes hero-rise {
		from {
			opacity: 0;
			transform: translateY(1.25rem);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes portrait-float {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-0.65rem);
		}
	}

	@keyframes portrait-orbit {
		to {
			transform: rotateX(62deg) rotateZ(360deg);
		}
	}

	.portrait-card {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 5;
		transform-style: preserve-3d;
		transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateZ(0);
		transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
		animation: portrait-in 900ms cubic-bezier(0.16, 1, 0.3, 1) 120ms both;
	}

	.portrait-frame {
		position: absolute;
		inset: 0;
		overflow: hidden;
		border: 1px solid var(--line-strong);
		border-radius: 1.75rem;
		background: var(--surface);
		box-shadow:
			0 2.25rem 5rem rgba(65, 42, 25, 0.18),
			0 0.5rem 1.25rem rgba(65, 42, 25, 0.12);
		transform: translateZ(18px);
	}

	.portrait-frame::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		background:
			linear-gradient(145deg, rgba(255, 255, 255, 0.28), transparent 32%),
			linear-gradient(0deg, rgba(83, 53, 32, 0.12), transparent 38%);
		pointer-events: none;
	}

	.portrait-frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 20%;
		transform: scale(1.02);
		transition: transform 500ms ease;
	}

	.portrait-card:hover .portrait-frame img {
		transform: scale(1.055);
	}

	.portrait-glow {
		position: absolute;
		inset: 12% -12% -8%;
		z-index: -1;
		border-radius: 50%;
		background: radial-gradient(
			circle,
			color-mix(in srgb, var(--ai) 22%, transparent),
			transparent 68%
		);
		filter: blur(12px);
		transform: translateZ(-30px) translateY(8%);
	}

	.portrait-tag {
		position: absolute;
		right: -0.75rem;
		bottom: 1.5rem;
		display: grid;
		min-width: 7.25rem;
		padding: 0.65rem 0.8rem;
		border: 1px solid color-mix(in srgb, var(--ai) 18%, var(--line));
		border-radius: 0.75rem;
		background: color-mix(in srgb, var(--surface) 92%, transparent);
		box-shadow: 0 1rem 2.25rem rgba(65, 42, 25, 0.16);
		backdrop-filter: blur(12px);
		transform: translateZ(52px) rotate(-4deg);
	}

	.portrait-tag span {
		color: var(--muted);
		font-size: 0.65rem;
		font-weight: 800;
		letter-spacing: 0.16em;
		line-height: 1.2;
	}

	.portrait-tag strong {
		color: var(--ai);
		font-size: 1.2rem;
		line-height: 1.15;
	}

	@media (min-width: 48rem) {
		.portrait-stage {
			width: 21rem;
		}
	}

	@media (max-width: 47.99rem) {
		.portrait-tag {
			right: -0.25rem;
		}
	}

	@keyframes portrait-in {
		from {
			opacity: 0;
			transform: rotateX(8deg) rotateY(-12deg) translateY(28px) scale(0.96);
		}
		to {
			opacity: 1;
			transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateY(0) scale(1);
		}
	}
</style>
