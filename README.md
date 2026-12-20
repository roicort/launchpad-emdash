# Astro Launchpad

An Astro starter tailored for agencies and studios: MDX blog, global search, RSS, sitemap, light/dark/blue themes, and components ready to sell services or publish content.

![](./public/SS-1.png)

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/static-site?referralCode=welcome)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/roicort/launchpad)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Froicort%2Flaunchpad)

## Features
- [Lighthouse Score: 100](https://pagespeed.web.dev/analysis/https-roicort-github-io-launchpad/xthz1r5i4v?form_factor=mobile)
- Blog with Markdown/MDX, featured post, and tag listings
- Typed CMS content for posts and projects in [src/content.config.ts](src/content.config.ts)
- Site-wide CMS search via EmDash LiveSearch in an accessible modal
- SEO-ready: OpenGraph/Twitter, canonical links, and preloaded fonts in [src/components/BaseHead.astro](src/components/BaseHead.astro)
- Themes `light/dark/blue` with persistent toggle; debug toggle for layout borders
- RSS (`/rss.xml`) and sitemap (`/sitemap-index.xml`) generated automatically


<div style="display: flex; align-items: center; gap: 10px; width: 100%; margin-top: 20px;">
    <img src="./public/SS-2.png" style="width: 180px; vertical-align: middle;" />
    <img src="./public/SS-3.png" style="width: 180px; vertical-align: middle;" />
    <img src="./public/SS-4.png" style="width: 180px; vertical-align: middle;" />
</div>


## Requirements
- Bun
- Astro 7
- Tailwind CSS

## Install & run

```sh
# install dependencies
bun install

# start dev server
bun run dev

# production build
bun run build

# preview the build
bun run preview
```

## Content
- EmDash Settings → General controls the site title, tagline, logo, favicon, public URL, blog/project page size, date format, and timezone. The footer clock uses the current page language. Seed settings apply during initial setup, not automatically to existing sites. The sitemap uses the `site` URL in `astro.config.mjs` at build time.
- Posts: add `.md` or `.mdx` under `src/content/blog`. Schema validates `title`, `description`, `pubDate`, `updatedDate?`, `heroImage?`, `tags[]`.
- Author profiles and post credits use EmDash bylines.
- Social profiles are managed in EmDash Settings → Social. Supported profiles render in the footer; enter a handle or a full HTTP(S) URL. The former X and LinkedIn entries were placeholders, and the email entry had no address, so only GitHub (`roicort`) was migrated.
- Footer resource links and site navigation are grouped under translated headings in one EmDash `footer` menu. The social links remain managed in EmDash Settings → Social.

### EmDash bylines

Blog posts use EmDash byline credits, including co-authors and credit roles. The team page lists bylines credited to published posts in the current language and deduplicates co-authors across posts. Author profile URLs use `/authors/<slug>` and render byline profiles.

Create bylines and their translations in EmDash, using the same slug in each language so the language selector can discover them. Credit posts in the editor. Profiles display the built-in name, bio, avatar and website, plus all non-empty custom fields automatically. Public byline data contains field slugs and values, not schema labels, so labels are derived from slugs. HTTP(S) values become links; boolean values are localized. Configure custom fields and byline translations in the admin; the EmDash seed format does not currently support either.

## Internationalization
- English is the default language; Spanish, Portuguese, French, Russian, and Chinese pages use `/es/`, `/pt/`, `/fr/`, `/ru/`, and `/zh/` prefixes (after the configured base path).
- Shared UI translations and per-page dictionaries live directly in `src/i18n/`. The page templates in `src/templates/` are shared by all languages.
- The language selector, translated routes, and alternate links use the locales configured in Astro. Each configured locale must also have a language definition and UI dictionary in `src/i18n/ui.ts`.
- `useTranslations()` resolves each UI or page key in the selected language, then falls back to Astro's configured `i18n.defaultLocale` with a warning. Array values fall back as a whole; missing default values are errors.
- Blog posts, project entries, bylines, and testimonials remain in English for now. Links to blog posts and individual projects continue to use their existing English URLs.

Frontmatter example:
```md
---
title: "How we launch in 6 weeks"
description: "End-to-end process for small teams."
pubDate: 2024-12-12
updatedDate: 2025-01-03
tags: [delivery, process]
heroImage: ../../assets/blog/ship.jpg
---
```

## Quick customization
- Site name and description in [src/consts.ts](src/consts.ts).
- Navigation and hero actions in [src/pages/index.astro](src/pages/index.astro).
- Colors, type, and utilities in `src/styles/global.css`.
- The header navigation uses the translated `header` menu managed in EmDash; search and toggles remain in [src/components/Header.astro](src/components/Header.astro).
- The footer renders the EmDash-managed `footer` widget area.
- Publications are managed in EmDash and rendered at `/publications` and localized detail routes, with downloadable files, descriptions, abstracts, featured images, rich content, and citations.
- About and its `es`, `en`, and `pt` translations are managed in EmDash's Pages collection as `Hero`, `Rich text`, `Values grid`, and `Call to action` blocks; the `Default` layout keeps a narrow reading column.
- Key components: base layout ([src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro)).

## Available scripts
- `bun run dev`: server on `localhost:4321` (Astro default).
- `bun run build`: outputs `dist/` ready to deploy.
- `bun run preview`: serves the built site locally.

## Deploy
Output is static HTML. Upload `dist/` to your platform of choice (Netlify, Vercel, Cloudflare Pages, S3+CDN). Set `BASE_URL` if you publish under a subpath.
