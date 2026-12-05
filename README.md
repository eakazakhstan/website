# Effective Altruism Kazakhstan — website

Static site built with [Astro](https://astro.build), styled to the
[Effective Altruism brand essentials](https://guidelines.effectivealtruism.org/).

## Develop

Uses [bun](https://bun.sh) and [portless](https://github.com/vercel-labs/portless).

```sh
bun install
bun run dev        # https://eakazakhstan.localhost
bun run dev:raw    # plain astro dev on a port, without portless
bun run build      # static output in dist/
bun run preview
```

## Editing content

| What | Where |
| --- | --- |
| Group name, domain, contact links, nav | `src/data/site.ts` (empty contact fields are hidden) |
| Events | one Markdown file per event in `src/content/events/` (template below; `draft: true` shows only in dev) |
| Pages | `src/pages/` |
| Brand tokens (colours, type, spacing) | `src/styles/global.css` |

### Event template

`src/content/events/2027-01-intro-meetup.md` (the file name becomes the URL):

```md
---
title: 'Intro to Effective Altruism: open meetup'
date: 2027-01-20T19:00:00+05:00
city: Almaty
venue: Venue name        # optional
format: In person        # In person | Online | Hybrid
summary: One or two sentences shown on the events list.
registrationUrl: https://…  # optional
draft: false
---

Longer description for the event page.
```

## Brand notes

From guidelines.effectivealtruism.org:

- **Colours:** Tropical Teal `#00BEBB` (accent), Dark Teal `#003F3E` (dark surfaces), Cream `#FCF8F4` (background), Ink `#231F1B` (text). Extended: Sky, Terracotta, Brick, Yellow.
- **Type:** Inter for body and UI, EB Garamond for display headlines and pull quotes (self-hosted via Fontsource).
- **Logo:** `public/brand/` holds the horizontal, stacked, white and symbol-only lockups, put together from the official assets. Don't recolour, outline, stretch or rearrange them. Keep at least one symbol-width of clear space around them.
- **Contrast:** Tropical Teal fails AA as text on Cream, so it's used for fills (buttons with Ink text), underlines and focus rings only. Link text is Dark Teal.
- **Icons:** the guidelines call for Font Awesome 7 Pro (paid). `src/components/Icon.astro` has a few lookalike line icons (1.5px stroke, rounded) used only for wayfinding.
- The guidelines have no rules yet for naming local groups. Check with CEA before launch.
