# Sok Rithpanha / ソクリッパンニャ — Developer Portfolio

日本語（既定）と English を切り替えられる、SvelteKit 製のポートフォリオサイトです。
Bilingual (ja / en) portfolio built with SvelteKit, TypeScript (strict), Tailwind CSS and
deployed on Vercel.

## 内容の編集 / Editing content

**`src/lib/data/portfolio.ts` だけ**を編集すれば、UI コンポーネントに触れずに全内容を更新できます。
All content lives in that single file, with `ja` / `en` for every string.
Search for `TODO` to find what still needs your real values:

- `contact.email`, `contact.socials` — email address, GitHub and LinkedIn URLs
- `projects[].githubUrl` / `liveUrl` — set a URL to show the button, leave `''` to hide it

## コマンド / Commands

```sh
npm install
npm run dev       # local dev server
npm run check     # svelte-check (TypeScript strict)
npm run lint      # prettier --check + eslint
npm run format    # prettier --write
npm run build     # production build for Vercel
npm run preview   # preview the production build locally
```

## Vercel 設定 / Configuration

The project uses `@sveltejs/adapter-vercel`. In Vercel project settings, set the Root Directory
to `portfolio/portfolio` and the Framework Preset to `SvelteKit`. The adapter creates
`.vercel/output`; do not set the output directory to `public`.

## 構成 / Structure

```
src/lib/data/portfolio.ts   all content (ja / en)
src/lib/components/         Navbar, Hero, About, Projects, Skills, Contact, Footer
src/lib/i18n.svelte.ts      language state (per request, stored in a cookie)
src/hooks.server.ts         reads the lang / theme cookies so SSR matches the visitor
vercel.json                 Vercel build output configuration
```
