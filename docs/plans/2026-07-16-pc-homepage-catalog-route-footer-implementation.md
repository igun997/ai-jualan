# PC Homepage, Catalog Route, and Trust Footer Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Deliver PC commerce homepage content, reusable trust footer, and SEO-friendly SSR catalog route backed by URL state and fixtures.

**Architecture:** Reuse fixture repositories and composed storefront components. Build typed footer first, then recast homepage fixture content, then add server parser/load/route composition. Catalog query parsing remains pure and tested; no persistence or API calls.

**Tech Stack:** SvelteKit SSR, Svelte 5, TypeScript, Paraglide, Bun test, Storybook, shadcn-svelte, Hugeicons.

---

### Task 1: Build typed trust footer

**Files:**

- Create: `src/lib/components/storefront/StorefrontFooter.svelte`
- Create: `src/stories/storefront/StorefrontFooter.stories.svelte`
- Modify: `messages/en.json`
- Modify: `messages/id.json`

**Step 1: Write failing Storybook story**

Create desktop and mobile footer stories importing `StorefrontFooter`. Include trust cards for tracked delivery, warranty/returns, secure payments, and build support; grouped shop/support/company links; legal links; payment labels.

**Step 2: Verify RED**

Run `bun run check`. Expected: missing component import.

**Step 3: Implement minimal reusable footer**

Define typed props for promise cards, link groups, payment labels, contact, legal links, and copyright. Use semantic `<footer>`, labelled navigation groups, existing `Card`/`Separator`/`Button` primitives, Hugeicons, semantic tokens, and responsive grid. No labels/routes hardcoded in component.

**Step 4: Verify GREEN**

Run `bun run check && bun run lint`.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/StorefrontFooter.svelte src/stories/storefront/StorefrontFooter.stories.svelte messages
git commit -m "feat: add storefront trust footer"
```

### Task 2: Recast homepage fixture as PC commerce

**Files:**

- Modify: `messages/en.json`
- Modify: `messages/id.json`
- Modify: `src/lib/components/storefront/homepage/fixtures.ts`
- Modify: `src/lib/server/storefront/homepage-repository.test.ts`
- Modify: `src/routes/+page.svelte`

**Step 1: Write failing repository expectations**

Assert English homepage categories are laptops, desktops, components, accessories; hero and editorial hrefs point to `/collections` category queries; localized meta content describes PC buying.

**Step 2: Verify RED**

Run `bun test src/lib/server/storefront/homepage-repository.test.ts`.

**Step 3: Update fixture and messages**

Replace travel/footwear campaign copy, imagery, alt text, categories, navigation, editorial and service promises with PC-specific content. Preserve localization factory shape and fixture product ids. Compose `StorefrontFooter` in root route from fixture-provided typed content.

**Step 4: Verify GREEN**

Run `bun test src/lib/server/storefront/homepage-repository.test.ts && bun run check`.

**Step 5: Commit**

```bash
git add messages src/lib/components/storefront/homepage/fixtures.ts src/lib/server/storefront/homepage-repository.test.ts src/routes/+page.svelte
git commit -m "feat: recast homepage for PC commerce"
```

### Task 3: Add pure catalog URL query parser

**Files:**

- Create: `src/lib/server/storefront/catalog-query.ts`
- Create: `src/lib/server/storefront/catalog-query.test.ts`

**Step 1: Write failing parser tests**

Test absent query defaults; supported `sort`, category, variant, rating, min/max price, and positive page parse correctly; invalid or out-of-range values fall back safely.

**Step 2: Verify RED**

Run `bun test src/lib/server/storefront/catalog-query.test.ts`.

**Step 3: Implement parser**

Return typed `CatalogQuery`; whitelist sort values and category/variant IDs against fixture products; clamp rating/prices/page. Keep function independent of SvelteKit.

**Step 4: Verify GREEN**

Run `bun test src/lib/server/storefront/catalog-query.test.ts src/lib/components/storefront/product/catalog.test.ts`.

**Step 5: Commit**

```bash
git add src/lib/server/storefront/catalog-query.ts src/lib/server/storefront/catalog-query.test.ts
git commit -m "feat: parse catalog URL state"
```

### Task 4: Render SSR catalog route

**Files:**

- Create: `src/routes/collections/+page.server.ts`
- Create: `src/routes/collections/+page.svelte`
- Modify: `src/lib/components/storefront/product/CatalogComposition.svelte`
- Modify: `src/lib/server/storefront/homepage-repository.ts` only if a separate fixture accessor is needed

**Step 1: Write failing SSR acceptance check**

Start dev server. Fetch `/collections?category=laptops&sort=price-asc` with curl and assert title, selected category product, and formatted IDR price are in initial HTML.

**Step 2: Implement server load and route**

Resolve locale after middleware, create localized fixture products, parse URL, derive server catalog result, and return serializable route data. Render route head title/description/canonical and `CollectionPage` JSON-LD. Give `CatalogComposition` controlled initial query props and URL-navigation callback behavior.

**Step 3: Verify SSR and route behavior**

Run curl acceptance check, then local `agent-browser` desktop/mobile catalog interactions. Verify filter/sort/page modifies query state while retaining visible state.

**Step 4: Commit**

```bash
git add src/routes/collections src/lib/components/storefront/product/CatalogComposition.svelte
git commit -m "feat: render SSR PC catalog route"
```

### Task 5: Final verification

Run serially:

```bash
bun run check
bun run lint
bun run format
bun run build-storybook
bun run test
```

Use `agent-browser` to inspect footer desktop/mobile, homepage PC campaign content, and catalog URL behavior. Run `git diff main...HEAD --check` before final commit.
