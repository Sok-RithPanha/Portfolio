// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			lang: 'ja' | 'en';
			/** Empty string means "follow the OS setting" (resolved in app.html). */
			theme: 'light' | 'dark' | '';
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
