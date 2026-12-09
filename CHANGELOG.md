# Changelog

All notable changes to the "Ovidius" theme will be documented in this file.

## 2.2.0

- added draft posts: `draft: true` in a post's frontmatter keeps it out of production builds, while it still renders in `astro dev` with a "Draft" label
- **now requires Node.js 22.23.4 or newer** (updated `engines.node` in `package.json`)
- updated Astro and official integrations
- updated Tailwind CSS, Prettier, and Fontsource dependencies
- added an npm override for `postcss-selector-parser` to resolve an `npm audit` advisory in `@tailwindcss/typography`

## 2.1.0

- updated Astro and official integrations
- updated Prettier dependencies and reformatted source files to match

## 2.0.1

- simplified canonical and share URLs to use `Astro.url.pathname` with the configured `site`
- removed `astro check` from the build step, still available via the `check` script

## 2.0.0

- upgraded to Astro v7 and updated official integrations to compatible versions
- **now requires Node.js 22.12 or newer** (added `engines.node` to `package.json`)
- updated Tailwind CSS, Prettier, and Fontsource dependencies
- added `astro check` (via `@astrojs/check`) as a `check` script and to the build step for type safety
- migrated `z` import to `astro/zod` (deprecated in `astro:content`)
- simplified canonical URL handling in `BaseHead` (strips the fragment, preserves query params and structure)
- fixed footer spacing between the year and site link (Astro v7 whitespace handling)
- fixed `rel="noopener noreferrer"` typo on post share links
- updated X/Twitter share link to `x.com`
- removed redundant date mutation from the RSS `pubDate`

## 1.0.0

- updated all dependencies to latest versions
- removed `NoHeaderLayout` and added named slots to `BaseLayout`
- improved accessibility and visual contrast
- switched to plain `.svg` icons from `src/assets/icons` and updated `Icon.astro`
- moved ssite configuration type definitions to `types.ts`
- updated `Hero` component to receive props from pages instead of importing `site-config` directly
- refactored and improved `Subscribe` component for cleaner config
- switched to Astro optimized image handling and introduced `CustomImage` component

## 0.1.0

- upgraded to Astro v5

## 0.0.2

- improved blog document outline
