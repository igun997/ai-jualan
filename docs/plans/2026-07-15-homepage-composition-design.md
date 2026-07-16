# Homepage Composition Design

**Goal:** Build Svelte Shopframe homepage as SEO-friendly, server-rendered composition of reusable storefront UI. Initial data comes from typed fixtures behind a replaceable repository shell.

## Product intent

Homepage follows **The Considered Counter**: calm editorial discovery with evidence-led purchase decisions. Hero blends campaign promotion and category routing. Product comparison stays on product-detail pages.

Homepage includes campaign hero, promo strip, category entry, featured and recently viewed rails, editorial stories, service promises, and newsletter capture. It avoids marketplace density, discount spam, and decorative glassmorphism.

## Architecture

Reusable feature components live under `src/lib/components/storefront/homepage/`. Existing `HeaderSlider`, `CategoryCarousel`, `ProductCard`, `StorefrontNav`, and shadcn-svelte primitives are composed rather than duplicated.

```text
src/lib/components/storefront/homepage/
  types.ts
  HomepageComposition.svelte
  PromoStrip.svelte
  CategoryEntryGrid.svelte
  ProductRail.svelte
  EditorialStory.svelte
  ServicePromiseList.svelte
  NewsletterSignup.svelte
src/lib/server/storefront/
  homepage-repository.ts
src/routes/
  +page.server.ts
  +page.svelte
src/stories/storefront/
  Homepage*.stories.svelte
```

`HomepageData` and individual section props are public, typed, serializable contracts. Components receive data and callbacks through props. No reusable component contains product copy, categories, routes, or persistence.

## Data and rendering

`+page.server.ts` loads one `HomepageData` payload through `HomepageRepository`. The first adapter uses typed dummy fixtures. A future API adapter replaces only repository implementation, leaving routes and component APIs stable.

SvelteKit SSR renders hero copy, category links, product names and prices, service content, newsletter markup, and metadata in initial HTML. CSR hydrates existing interactions only: slider controls, carousel scrolling, nav search/cart, and newsletter inline validation. No client data fetch is needed for initial homepage.

`+page.svelte` owns title, description, canonical URL, Open Graph metadata, and homepage JSON-LD from typed metadata. Hero image receives priority loading; below-fold media lazy loads with dimensions and descriptive alt text.

## Component behavior

- `PromoStrip`: short campaign or shipping message, optional link.
- `CategoryEntryGrid`: visual category links with accessible labels.
- `ProductRail`: typed heading and products, composing existing product cards/carousel; empty state is optional for stories and omitted on route.
- `EditorialStory`: image-led narrative block with one clear CTA.
- `ServicePromiseList`: compact factual purchase confidence content.
- `NewsletterSignup`: local valid, error, and success state only; no fake submission.
- `HomepageComposition`: ordered semantic composition. Optional sections do not create blank wrappers.

All components use semantic theme tokens, `cn`, configured Hugeicons, visible focus, keyboard semantics, descriptive image alt text, and reduced-motion-safe behavior.

## Failure states and testing

- Missing optional content omits its section.
- Empty rails have an instructional Storybook state; production homepage skips them.
- Data-loader failure reaches SvelteKit error boundary.
- Images reserve space, handle meaningful alternative text, and load according to viewport priority.
- Newsletter validates locally and exposes status accessibly.

Each component ships focused Storybook states for populated, empty, loading/error where relevant, desktop, and mobile. Repository tests lock fixture contract. Homepage integration story verifies component composition. Browser checks validate SSR source content, desktop/mobile interaction, and accessible navigation.

## Delivery order

1. Define homepage data contract and fixture repository.
2. Create independently testable homepage components and stories.
3. Add homepage composition and route-level SSR shell.
4. Add SEO metadata, error boundary coverage, integration story, and browser checks.
5. Run `bun run check`, `bun run lint`, `bun run format`, `bun run build-storybook`, and `bun run test`.
