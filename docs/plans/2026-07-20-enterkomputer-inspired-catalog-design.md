# Enterkomputer-Inspired Computer Catalog Design

**Date:** 2026-07-20
**Status:** Approved

## Goal

Replace lifestyle storefront fixtures with realistic bilingual computer-retail dummy data, seeded Picsum placeholder imagery, and PNG brand assets while preserving Svelte Shopframe’s calm premium product experience.

## Source boundary

Enterkomputer category structure informs taxonomy only. Direct scraping is blocked by Cloudflare. Implementation will not clone proprietary product copy, current prices, or proprietary images. Product names, prices, merchandising copy, and category descriptions are original dummy content. Images use stable seeded Picsum placeholder URLs selected by user. Picsum does not guarantee computer-specific imagery.

## Catalog

Create 24 typed products across eight categories:

1. Processor
2. Motherboard
3. Graphics Card / VGA
4. Memory
5. Storage
6. Power Supply
7. PC Case
8. Notebook

Each category has three products. Stable product identity, prices, inventory, ratings, variants, and image paths remain locale-neutral. Product titles, category labels, homepage labels, alt text, and marketing copy support Indonesian and English through Paraglide messages.

`src/lib/components/storefront/fixtures.ts` remains single product fixture source consumed by catalog repository, homepage, cart tests, search, and Storybook stories. Product images use stable `https://picsum.photos/seed/...` placeholder URLs.

## Homepage

Update homepage composition from lifestyle goods to computer retail:

- Two hardware-focused hero slides
- Eight category entry points
- Featured and best-selling product rails
- PC-building editorial section
- Clear delivery, warranty/returns, and technical-support promises
- Computer-shopping newsletter copy
- Category-aware desktop mega menu and mobile links

Visual system remains existing “Considered Counter”: warm neutrals, editorial campaign headings, clear product evidence, restrained promotion, no marketplace discount noise.

## Brand assets

Preserve existing `static/svelte-shopframe-mark.svg` mark. Export transparent PNG variants under `static/brand/`, including Storybook-scale logo and favicon sizes. Replace default Svelte favicon with PNG brand favicon in root layout.

Add focused Storybook brand stories showing:

- Default mark on light surface
- Inverse-context presentation on dark surface
- Favicon-scale rendering

## Image handling

Use stable seeded Picsum placeholder URLs. Picsum does not support subject filtering, so seeds may not render computer-specific imagery. Keep descriptive alt text and browser broken-image verification.

## Failure handling

Fixture consumers continue using existing empty/loading/error states. Unexpected non-Picsum fixture image paths fail automated validation. Browser broken-image checks catch unavailable remote placeholders.

## Validation

- Fixture tests: 24 products, eight categories, three per category, positive prices, stable bilingual identity, seeded Picsum image URLs
- Repository tests: localized category filtering and pagination
- Homepage tests: computer-focused navigation/content and bilingual canonical data parity
- `bun run check`
- `bun run lint`
- `bun run format`
- `bun run build-storybook`
- `bun run test`
- Local Storybook browser verification for brand assets, product card, catalog, homepage
- Local storefront browser smoke test for homepage, collections, search/cart, favicon, and broken images
