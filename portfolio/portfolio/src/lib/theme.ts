const ONE_YEAR = 60 * 60 * 24 * 365;

/** Flips light/dark on <html> and remembers the choice in a cookie. */
export function toggleTheme(): void {
	const root = document.documentElement;
	const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
	root.dataset.theme = next;
	document.cookie = `theme=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}
