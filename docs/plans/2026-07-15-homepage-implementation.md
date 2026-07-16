# Storefront Homepage Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Replace SvelteKit starter home page with SEO-friendly SSR storefront homepage assembled from typed, reusable feature components and fixture data behind a future API boundary.

**Architecture:** `HomepageRepository` returns serializable `HomepageData` to `+page.server.ts`. Public homepage types and prop-driven components live under `$lib/components/storefront/homepage`; initial repository implementation uses existing fixture products. `+page.svelte` renders primary content and metadata on server, while Svelte hydration supplies slider, carousel, navigation, and newsletter feedback.

**Tech Stack:** Svelte 5 runes, SvelteKit SSR/load functions, TypeScript, Tailwind CSS 4, shadcn-svelte, Hugeicons, Storybook 10, Bun test, agent-browser.

---

### Task 1: Create homepage data contract and fixture repository

**Files:**

- Create: `src/lib/components/storefront/homepage/types.ts`
- Create: `src/lib/server/storefront/homepage-repository.ts`
- Create: `src/lib/server/storefront/homepage-repository.test.ts`

**Step 1: Write failing repository contract test**

Define assertions that `getHomepage()` returns a title, description, canonical path, hero slides, category links, at least one populated product rail, and product image/price data. Keep fixtures serializable.

```ts
const homepage = await getHomepage();
expect(homepage.meta.title).toContain('Svelte Shopframe');
expect(homepage.productRails.some((rail) => rail.products.length > 0)).toBe(true);
expect(homepage.categories.every((category) => category.href.startsWith('/'))).toBe(true);
```

**Step 2: Run test to verify failure**

Run: `bun test src/lib/server/storefront/homepage-repository.test.ts`

Expected: FAIL, module does not exist.

**Step 3: Define public types and minimal fixture adapter**

Add `HomepageMeta`, `HomepageCategory`, `ProductRailData`, `EditorialStoryData`, `ServicePromise`, `NewsletterData`, and `HomepageData`. Reuse existing `Product`, `HeaderSlide`, `MegaMenuGroup`, and `NavLink` types. Export `HomepageRepository` with `getHomepage(): Promise<HomepageData>`.

Implement fixture repository using existing `$lib/components/storefront/fixtures` data. Use valid internal hrefs (`/collections/...`, `/products/...`) and complete image alt text. Do not add API code, localStorage, or fake network latency.

**Step 4: Run test to verify pass**

Run: `bun test src/lib/server/storefront/homepage-repository.test.ts`

Expected: PASS.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/homepage/types.ts src/lib/server/storefront/homepage-repository.ts src/lib/server/storefront/homepage-repository.test.ts
git commit -m "feat: add homepage fixture repository"
```

### Task 2: Build static homepage discovery sections

**Files:**

- Create: `src/lib/components/storefront/homepage/PromoStrip.svelte`
- Create: `src/lib/components/storefront/homepage/CategoryEntryGrid.svelte`
- Create: `src/lib/components/storefront/homepage/EditorialStory.svelte`
- Create: `src/lib/components/storefront/homepage/ServicePromiseList.svelte`
- Create: `src/stories/storefront/PromoStrip.stories.svelte`
- Create: `src/stories/storefront/CategoryEntryGrid.stories.svelte`
- Create: `src/stories/storefront/EditorialStory.stories.svelte`
- Create: `src/stories/storefront/ServicePromiseList.stories.svelte`

**Step 1: Add focused Storybook states before implementation**

Create one story per semantic state: promo default/no-link, categories populated/empty/mobile, editorial normal/reversed/mobile, service promises populated. Bind stable args and callback actions through `defineMeta`.

**Step 2: Run Storybook to verify missing component imports fail**

Run: `bun run storybook`

Expected: Storybook reports unresolved component imports. Stop server after confirmation.

**Step 3: Implement prop-only semantic sections**

- `PromoStrip`: `<aside>` with optional anchor, no campaign copy hardcoded.
- `CategoryEntryGrid`: `<nav aria-label>` with responsive grid, image, label, and route supplied by `HomepageCategory`.
- `EditorialStory`: `<article>` with optional reversed visual order, one CTA, descriptive image alt text, and editorial heading.
- `ServicePromiseList`: semantic list of icon, title, and description. Accept `HugeIcon` component data through props or map only passed icon identifiers inside a typed adapter.

Use existing `Button`, semantic tokens, `cn`, mobile-first grid classes, and no decorative card grid. Keep page-level headings outside each reusable section.

**Step 4: Run component checks**

Run: `bun run check && bun run lint`

Expected: PASS.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/homepage src/stories/storefront/PromoStrip.stories.svelte src/stories/storefront/CategoryEntryGrid.stories.svelte src/stories/storefront/EditorialStory.stories.svelte src/stories/storefront/ServicePromiseList.stories.svelte
git commit -m "feat: add homepage discovery sections"
```

### Task 3: Build product rail and newsletter interaction

**Files:**

- Create: `src/lib/components/storefront/homepage/ProductRail.svelte`
- Create: `src/lib/components/storefront/homepage/NewsletterSignup.svelte`
- Create: `src/stories/storefront/ProductRail.stories.svelte`
- Create: `src/stories/storefront/NewsletterSignup.stories.svelte`

**Step 1: Create Storybook interaction states**

Add product rail stories for populated, empty, and mobile. Add newsletter stories for default, invalid email, disabled, and submitted success. Expose `onSubscribe` as an action; do not call an API.

**Step 2: Verify Storybook fails before components exist**

Run: `bun run storybook`

Expected: unresolved imports for `ProductRail` and `NewsletterSignup`.

**Step 3: Implement reusable components**

`ProductRail` wraps `CategoryCarousel` and forwards `productHref`, `onAddToCart`, and `onSelect`. Do not duplicate `ProductCard` behavior. Render story-only empty state; parent composition omits an empty rail.

`NewsletterSignup` uses native email form semantics, local `$state` for entered email and submission state, `aria-live` feedback, and callback emission only after valid input. Submit handler must call `preventDefault`; no fake request or persistence. Ensure invalid email has visible and programmatic error association.

**Step 4: Run Svelte validation**

Run: `bun run check && bun run lint`

Expected: PASS.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/homepage/ProductRail.svelte src/lib/components/storefront/homepage/NewsletterSignup.svelte src/stories/storefront/ProductRail.stories.svelte src/stories/storefront/NewsletterSignup.stories.svelte
git commit -m "feat: add homepage rail and newsletter"
```

### Task 4: Compose homepage feature and integration story

**Files:**

- Create: `src/lib/components/storefront/layout/StorefrontPageShell.svelte`
- Create: `src/lib/components/storefront/homepage/HomepageComposition.svelte`
- Create: `src/stories/storefront/StorefrontPageShell.stories.svelte`
- Create: `src/stories/storefront/HomepageComposition.stories.svelte`

**Step 1: Add failing composition story**

Create page shell stories for `full`, `contained`, and `split` modes. Create populated desktop and mobile composition stories from shared fixture data. Add a sparse state with omitted optional sections and empty product rail; page should not render blank wrappers.

**Step 2: Run Storybook to verify failure**

Run: `bun run storybook`

Expected: unresolved composition import.

**Step 3: Implement ordered semantic composition**

Implement `StorefrontPageShell` as a semantic wrapper with `full`, `contained`, and `split` visual modes. It owns only width, gutters, and grid rhythm. It never emits SEO metadata, structured data, or product copy.

After the promo strip, use a deliberate 32px mobile / 40px desktop top rhythm before the category section. Do not couple that top gap to broad vertical page padding.

Compose existing `HeaderSlider` and new sections in this exact order:

1. header slider
2. promo strip
3. category entry grid
4. featured product rail(s)
5. editorial story block(s)
6. recently viewed rail
7. service promises
8. newsletter

Wrap page content in semantic `main`. Use deliberate spacing rhythm, max-width only for readable content groups, and omit optional sections/empty rails. Forward callbacks for hero selection, product selection/add-to-cart, category selection, and newsletter subscription.

**Step 4: Run checks and visual catalog build**

Run: `bun run check && bun run lint && bun run build-storybook`

Expected: PASS.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/layout/StorefrontPageShell.svelte src/lib/components/storefront/homepage/HomepageComposition.svelte src/stories/storefront/StorefrontPageShell.stories.svelte src/stories/storefront/HomepageComposition.stories.svelte
git commit -m "feat: compose storefront homepage"
```

### Task 5: Add SSR route and SEO metadata

**Files:**

- Create: `src/routes/+page.server.ts`
- Modify: `src/routes/+page.svelte`
- Create: `src/routes/+error.svelte`

**Step 1: Define SSR acceptance check**

Start dev server and fetch `/` without browser JavaScript. Confirm returned HTML includes homepage `<title>`, meta description, hero heading, category link, product title, and formatted IDR price.

Run:

```bash
bun run dev
curl --silent http://localhost:5173/ | grep -E "<title>|Canvas Weekender|Rp9.990.000|collections"
```

Expected: initial check fails while starter page is active.

**Step 2: Implement server load and route**

In `+page.server.ts`, call `getHomepage` and return only serialized `HomepageData`. Keep default `ssr` and `csr` enabled. Do not call browser APIs.

In `+page.svelte`, type `data` with generated `PageProps`, render `StorefrontNav` plus `HomepageComposition`, and construct `<svelte:head>` metadata from `data.homepage.meta`: title, description, canonical, Open Graph fields, and safe `WebSite` JSON-LD. Use route data for all visible content, no hardcoded fixture copy.

Create root `+error.svelte` with semantic fallback heading, message, and link to `/`.

**Step 3: Verify SSR acceptance check passes**

Run prior dev-server/curl command.

Expected: returned HTML contains expected meta and storefront content before hydration.

**Step 4: Run framework checks**

Run: `bun run check && bun run lint && bun run build`

Expected: PASS.

**Step 5: Commit**

```bash
git add src/routes/+page.server.ts src/routes/+page.svelte src/routes/+error.svelte
git commit -m "feat: render storefront homepage with ssr"
```

### Task 6: Browser verification and final quality gates

**Files:**

- Create: `scripts/test-storefront-browser.sh`
- Modify: `package.json`

**Step 1: Write browser workflow script**

Start Storybook or dev server through a guarded shell process. Use `agent-browser` snapshot/semantic locators to verify:

- desktop hero next/previous controls change slide
- category link is keyboard reachable
- product rail next button scrolls
- newsletter invalid email exposes error, valid email exposes success
- mobile viewport exposes bottom navigation and usable search control

Always clean up server process. Add script to `package.json` as `test:storefront-browser`; retain existing `test:browser` behavior unless validated replacement is intentional.

**Step 2: Run script to verify behavior**

Run: `bun run test:storefront-browser`

Expected: PASS with each interaction asserted.

**Step 3: Manually verify Storybook desktop and mobile**

Run: `bun run storybook`

Use agent-browser on local Storybook URLs. Check component stories and homepage composition in desktop and mobile viewports. Capture screenshots if a visual regression needs diagnosis.

**Step 4: Run mandatory quality gates**

Run:

```bash
bun run check
bun run lint
bun run format
bun run build-storybook
bun run test
bun run test:storefront-browser
```

Expected: all commands exit 0.

**Step 5: Commit**

```bash
git add scripts/test-storefront-browser.sh package.json
git commit -m "test: cover storefront homepage interactions"
```
