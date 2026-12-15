import { getContext, setContext } from 'svelte';
import type { Lang, Localized } from '#lib/data/portfolio.ts';

const KEY = Symbol('i18n');
const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Per-request language state. It lives in Svelte context (not a module-level
 * singleton) so concurrent server renders on a Worker never share state.
 */
export class I18n {
	lang = $state<Lang>('ja');

	constructor(lang: Lang) {
		this.lang = lang;
	}

	/** Picks the active-language string. Reactive when called inside templates. */
	t = (text: Localized): string => text[this.lang];

	set(lang: Lang): void {
		this.lang = lang;
		document.documentElement.lang = lang;
		document.cookie = `lang=${lang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
	}
}

export function setI18n(lang: Lang): I18n {
	return setContext(KEY, new I18n(lang));
}

export function getI18n(): I18n {
	return getContext<I18n>(KEY);
}
