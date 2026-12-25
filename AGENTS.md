# Repository Guidelines

## Project Structure & Module Organization

This is an Astro site deployed to Cloudflare Workers. Pages live in `src/pages/` and are prerendered (`export const prerender = true`), so add that line to any new static page; they build to slash-less addresses such as `/projects`. Shared page chrome, theme variables, navigation, and global browser interactions are in `src/layouts/Layout.astro`. Reusable UI belongs in `src/components/`, and public assets belong in `public/` (software preview images use `public/images/software/`, official logos use `public/images/logos/`).

Blog posts are MDX files in `src/content/posts/`. Their schema is defined in `src/content/config.ts`; `title`, `description`, and `date` are required, and posts with `draft: true` are omitted from listings.

## Build, Test, and Development Commands

```bash
npm run dev      # Start the Astro development server
npm run build    # Build dist/ and configure Cloudflare asset exclusions
npm run preview  # Preview the production build locally
```

No automated tests or linter are configured. Treat `npm run build` as the required validation step and manually check affected routes, responsive layouts, both themes, and interactive states.

## Coding Style & Naming Conventions

Follow the existing Astro and TypeScript style: two-space indentation in page/component markup, double quotes, semicolons in scripts, and descriptive camelCase variables. Name components in PascalCase (`Preview.astro`) and routes/assets in lowercase. Prefer scoped `<style>` blocks; reserve `Layout.astro` for genuinely site-wide styles and behavior. The site is set in JetBrains Mono (`--font-mono`) with running text in Libron (`--font-prose`); both are self-hosted: small Latin subsets in `src/assets/fonts/` cover normal text, and the full files in `public/fonts/` download only when a page uses a character outside the subset's `unicode-range`; `Layout.astro` applies the prose font to page paragraphs, blog post bodies, and modal text. Reuse theme tokens such as `--bg`, `--text`, `--text-muted`, `--text-faint`, `--border`, and `--link`.

## Hover Previews & Tooltips

Use `<Preview>` for image previews attached to words or links. Pass `src` and useful `alt` text; add `href` for a link or `modal` plus optional `title`/`caption` for an enlarged view. Pass both and the click opens the modal, whose image and title link out to `href`. Pass `notes` (an array of plain-text paragraphs, in which `[label](https://…)` becomes a link) for a longer write-up under the caption. Leave `src` off for a text-only modal. Its shared positioning, fading, adaptive border, and modal logic lives in `Layout.astro` and is driven by `data-preview`/`data-modal` attributes. Do not duplicate that script in pages.

Use `<Tooltip term="..." />` for definitions. Add or edit definitions in `src/data/terms.ts`.

Images under `public/images/software/` get a small hover-card copy at build time from `scripts/gallery.mjs`, which also makes the project gallery images and copies the GitHub profile picture. `Preview.astro` picks the copies up automatically.

## Loading Speed

`Layout.astro` fetches the menu's pages ahead of time and, in Chrome, renders one fully on hover. A page can therefore run its scripts before anyone sees it: use `whenIdle` for background downloads, and rely on `syncTheme` rather than reading the theme once. Cache lifetimes are in `public/_headers`; only give a path a long `immutable` lifetime if its filename contains a content hash. When adding a top-level page, add it to the one-minute group there.

## Section Headings

Use `<SectionHeading>` for page titles and section labels. It renders the small letter-spaced label with a hairline rule that runs to the edge of the column. Pass `as="h1"` for the first heading on a page and leave the default `h2` for sections below it. Keep the label text lowercase.

## Recommendation Images

Take recommendation screenshots with `npm run screenshot -- <url> <name>`, never by hand. It writes `public/images/software/<name>.webp` at a fixed window size, colour scheme, and output width so every modal image matches. Do not use a GitHub repository page as the image: for a tool with no page worth capturing, run `npm run card -- <name> "<title>" <icon file>` to generate a title card (the app's icon and name on a dark background) in the same size. Both share their settings in `scripts/capture.mjs`; change them there to restyle the whole set. Each recommendation's `logo` is the app's own icon, unmodified, as a 64px WebP in `public/images/logos/`; it is shown after the title at the text's own size. An optional `since` year shows as a `[used since 2022]` tag beside the title in the modal, never in the list; only set it when the user gives the year.

## Monthly Summaries

The homepage "month in review" section is generated from `src/data/months.ts`: one entry per month with a one-line `summary`, optional `notes` paragraphs, and an optional `photo`. It shows the latest four and hides itself when the list is empty.

## Pages & Navigation

The `/recommendations` page is generated from category/item data in `src/data/recommendations.ts`. When adding a top-level page, also update the navigation and active-route logic in `Layout.astro` and the page list in `src/pages/sitemap.xml.ts`. `Layout.astro` shows each page `title` as written, on its own, as the browser tab title and emits the description, canonical, and link-preview tags, so pass a bare `title` and a `description`.

## Commits & Pull Requests

Recent history uses short, imperative summaries such as `design overhaul` and `update config`. Keep commits focused. Pull requests should describe visible and architectural changes, note manual validation, link relevant issues, and include screenshots for UI changes in light, dark, and narrow-screen states where applicable.

## Deployment

Deployment is automatic: pushing to `main` triggers a Cloudflare Workers build that runs `npm clean-install`, `npm run build`, then `npx wrangler deploy` to the `aaron-portfolio` Worker, so a push publishes the site. Keep `package-lock.json` in sync with `package.json`, or the install step fails. The build writes `dist/.assetsignore` so Cloudflare’s static asset handler ignores `_worker.js` and `.DS_Store`. The `ASSETS` binding in `wrangler.toml` is required by the Astro adapter; without it unknown routes return a 500.
