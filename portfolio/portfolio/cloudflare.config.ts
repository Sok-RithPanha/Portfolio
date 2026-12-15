import { defineConfig } from 'cf/config';

// Cloudflare Workers configuration (replaces wrangler.toml for @sveltejs/adapter-cloudflare v10+).
// SvelteKit's Worker entrypoint is provided by the adapter, so only metadata is needed here.
export default defineConfig({
	worker: {
		name: 'portfolio',
		compatibilityDate: '2026-12-01'
	}
});
