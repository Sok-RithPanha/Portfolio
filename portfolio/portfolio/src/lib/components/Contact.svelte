<script lang="ts">
	import ArrowUpRight from 'lucide-svelte/icons/arrow-up-right';
	import Check from 'lucide-svelte/icons/check';
	import Copy from 'lucide-svelte/icons/copy';
	import Globe from 'lucide-svelte/icons/globe';
	import Mail from 'lucide-svelte/icons/mail';
	import { contact, ui } from '#lib/data/portfolio.ts';
	import { getI18n } from '#lib/i18n.svelte.ts';
	import BrandIcon from './BrandIcon.svelte';
	import ExternalLink from './ExternalLink.svelte';
	import SectionHeading from './SectionHeading.svelte';

	const i18n = getI18n();

	let status = $state<'idle' | 'copied' | 'failed'>('idle');
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyEmail(): Promise<void> {
		try {
			await navigator.clipboard.writeText(contact.email);
			status = 'copied';
		} catch {
			status = 'failed';
		}
		clearTimeout(resetTimer);
		resetTimer = setTimeout(() => (status = 'idle'), 2500);
	}
</script>

<section id="contact" class="py-20 md:py-28">
	<div class="wrap">
		<SectionHeading
			id="contact-title"
			title={i18n.t(ui.contact.title)}
			lead={i18n.t(ui.contact.lead)}
		/>

		<div class="rounded-2xl border border-line bg-surface p-6 sm:p-8">
			<p class="text-sm font-semibold text-muted">{i18n.t(ui.contact.email)}</p>
			<p class="mt-2 text-xl font-bold break-all sm:text-2xl">{contact.email}</p>

			<div class="mt-6 flex flex-wrap items-center gap-3">
				<button type="button" onclick={copyEmail} class="btn btn-primary">
					{#if status === 'copied'}
						<Check class="size-4" aria-hidden="true" />
						{i18n.t(ui.contact.copied)}
					{:else}
						<Copy class="size-4" aria-hidden="true" />
						{i18n.t(ui.contact.copy)}
					{/if}
				</button>
				<a href={`mailto:${contact.email}`} class="btn btn-quiet">
					<Mail class="size-4" aria-hidden="true" />
					{i18n.t(ui.contact.write)}
				</a>
				<span class="text-sm text-muted" role="status" aria-live="polite">
					{status === 'failed' ? i18n.t(ui.contact.copyFailed) : ''}
				</span>
			</div>
		</div>

		<ul class="mt-5 grid gap-5 sm:grid-cols-2" aria-label={i18n.t(ui.contact.links)}>
			{#each contact.socials as social (social.id)}
				<li>
					<ExternalLink
						href={social.url}
						class="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-ink"
					>
						<span class="grid size-11 shrink-0 place-items-center rounded-xl bg-ai/10 text-ai">
							{#if social.id === 'github' || social.id === 'linkedin'}
								<BrandIcon name={social.id} class="size-5" />
							{:else}
								<Globe class="size-5" aria-hidden="true" />
							{/if}
						</span>
						<span class="min-w-0 grow">
							<span class="block font-bold">{social.label}</span>
							<span class="block truncate text-sm text-muted">{social.handle}</span>
						</span>
						<ArrowUpRight
							class="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							aria-hidden="true"
						/>
					</ExternalLink>
				</li>
			{/each}
		</ul>
	</div>
</section>
