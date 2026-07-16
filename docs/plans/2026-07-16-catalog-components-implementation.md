# Catalog Components Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Build fixture-backed, responsive PC catalog components with laptops, desktops, parts, accessories, multi-variant products, filters, sorting, pagination, and resilient grid states.

**Architecture:** Retain `Product` and its base-price `ProductVariant` shape. Create a broad, localized personal-computing fixture catalog, then build pure catalog derivation utilities and compose them into reusable sidebar/mobile-sheet catalog controls. Route, URL query, repository, and per-variant price behavior remain deferred.

**Tech Stack:** Svelte 5, SvelteKit, TypeScript, Bun test, Paraglide, shadcn-svelte primitives, Hugeicons, Storybook, Tailwind v4.

---

### Task 1: Install missing official display primitives

**Files:**

- Create (CLI): `src/lib/components/ui/pagination/**`
- Create (CLI): `src/lib/components/ui/skeleton/**`
- Modify: generated registry files only as required by CLI

**Step 1: Verify primitives absent**

Run:

```bash
find src/lib/components/ui -maxdepth 1 -type d | sort
```

Expected: no `pagination/` or `skeleton/` directories.

**Step 2: Add official shadcn-svelte components**

Run:

```bash
bunx --bun shadcn-svelte@latest add pagination skeleton
```

Expected: registry creates only the needed primitive directories under `src/lib/components/ui/`.

**Step 3: Inspect generated APIs**

Read every new file and its barrel exports. Confirm imports use `$lib` aliases and semantic token classes.

**Step 4: Check generated code**

Run:

```bash
bun run check && bun run lint
```

Expected: pass.

**Step 5: Commit**

```bash
git add src/lib/components/ui/pagination src/lib/components/ui/skeleton
git commit -m "chore: add catalog display primitives"
```

### Task 2: Replace lifestyle fixtures with broad localized PC catalog

**Files:**

- Modify: `messages/en.json`
- Modify: `messages/id.json`
- Modify: `src/lib/components/storefront/fixtures.ts`
- Modify: `src/lib/components/storefront/fixtures.test.ts`
- Modify: `src/lib/components/storefront/homepage/fixtures.ts`
- Modify: `src/lib/server/storefront/homepage-repository.test.ts`
- Modify: `src/stories/storefront/ProductList.stories.svelte`

**Step 1: Write failing fixture tests**

Extend `fixtures.test.ts` with focused behavior:

```ts
test('PC catalog covers every browseable category with configurable products', () => {
	const categoryIds = new Set(products.map((product) => product.categoryId));
	expect(categoryIds).toEqual(new Set(['laptops', 'desktops', 'components', 'accessories']));
	expect(products).toHaveLength(32);
	expect(products.filter((product) => product.variants.length >= 2)).toHaveLength(32);
});

test('PC catalog keeps variants meaningful and inventory realistic', () => {
	expect(
		products.every((product) => product.variants.every((variant) => variant.label.length > 0))
	).toBe(true);
	expect(products.some((product) => product.variants.some((variant) => !variant.available))).toBe(
		true
	);
});
```

**Step 2: Verify RED**

Run:

```bash
bun test src/lib/components/storefront/fixtures.test.ts
```

Expected: FAIL because current fixtures have two lifestyle products and incomplete category coverage.

**Step 3: Add catalog messages**

Add matching English and Indonesian Paraglide keys for four category labels and 32 credible product names. Update homepage copy/navigation keys from travel/footwear to laptops, desktops, components, and accessories. Do not edit `src/lib/paraglide/`.

**Step 4: Implement fixture catalog**

Replace `productImages` and `createProducts(locale)` with 32 product records: eight laptops, eight desktops, eight components, eight accessories. Give every product two to four configuration variants such as RAM/SSD, GPU/RAM, capacity, color/layout, or connectivity. Include available and unavailable variants, credible IDR base/compare prices, stock, review, and sales values. Keep image arrays stable and sourced from appropriate public product photography. Use message calls for titles/categories and `createProducts(locale)` to preserve locale behavior.

Update homepage fixture categories, navigation, campaign links, images, and product rails to match PC commerce. Update stories and repository assertions to use new category/product IDs.

**Step 5: Verify GREEN**

Run:

```bash
bun test src/lib/components/storefront/fixtures.test.ts src/lib/server/storefront/homepage-repository.test.ts
bun run paraglide:compile
bun run check
```

Expected: pass with no diagnostics.

**Step 6: Commit**

```bash
git add messages src/lib/components/storefront/fixtures.ts src/lib/components/storefront/fixtures.test.ts src/lib/components/storefront/homepage/fixtures.ts src/lib/server/storefront/homepage-repository.test.ts src/stories/storefront/ProductList.stories.svelte
git commit -m "feat: add PC commerce catalog fixtures"
```

### Task 3: Add pure catalog sorting and paging derivation

**Files:**

- Create: `src/lib/components/storefront/product/catalog.ts`
- Create: `src/lib/components/storefront/product/catalog.test.ts`
- Modify: `src/lib/components/storefront/product/filter.ts`
- Modify: `src/lib/components/storefront/product/filter.test.ts`

**Step 1: Write failing derivation tests**

Define a small public API in the test:

```ts
const result = deriveCatalog(products, {
	filters: defaultFilters,
	sort: 'price-asc',
	page: 2,
	pageSize: 4
});

expect(result.totalItems).toBe(32);
expect(result.totalPages).toBe(8);
expect(result.items).toHaveLength(4);
expect(result.items[0]?.price.amount).toBeLessThanOrEqual(
	result.items[1]?.price.amount ?? Infinity
);
```

Add separate tests for latest, price descending, rating sorting; page bounds clamping; and filtering returning zero items. Use real fixtures, no mocks.

**Step 2: Verify RED**

Run:

```bash
bun test src/lib/components/storefront/product/catalog.test.ts
```

Expected: FAIL because `deriveCatalog` does not exist.

**Step 3: Implement minimal pure utility**

Create `CatalogSort`, `CatalogQuery`, `CatalogResult`, sort option data, and `deriveCatalog`. Reuse `filterProducts`; clone before sorting so fixture input never mutates. Clamp invalid page values to valid bounds; report zero pages as one UI page while preserving zero items.

**Step 4: Verify GREEN**

Run:

```bash
bun test src/lib/components/storefront/product/catalog.test.ts src/lib/components/storefront/product/filter.test.ts
```

Expected: pass.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/product/catalog.ts src/lib/components/storefront/product/catalog.test.ts src/lib/components/storefront/product/filter.ts src/lib/components/storefront/product/filter.test.ts
git commit -m "feat: derive sorted catalog pages"
```

### Task 4: Build reusable catalog controls and states

**Files:**

- Create: `src/lib/components/storefront/product/CatalogToolbar.svelte`
- Create: `src/lib/components/storefront/product/CatalogFilterSidebar.svelte`
- Create: `src/lib/components/storefront/product/CatalogFilterSheet.svelte`
- Create: `src/lib/components/storefront/product/CatalogPagination.svelte`
- Create: `src/lib/components/storefront/product/ProductGridState.svelte`
- Modify: `src/lib/components/storefront/product/ProductFilters.svelte`
- Modify: `src/lib/components/storefront/product/ProductList.svelte`
- Modify: `messages/en.json`
- Modify: `messages/id.json`

**Step 1: Write browser scenarios before components**

Extend `scripts/test-components-browser.sh` with local Storybook URLs for catalog controls. Assert filter sheet opens from visible mobile trigger; applying category filter changes product count; Clear returns all records; next pagination control changes current-page label; retry action clears error state.

**Step 2: Verify RED**

Run:

```bash
bash scripts/test-components-browser.sh
```

Expected: FAIL because catalog stories and controls do not exist.

**Step 3: Implement controls through installed primitives**

Use `Select`, `Slider`, `Sheet`, `Pagination`, `Empty`, `Skeleton`, `Button`, and `Badge`. `ProductFilters` gains a stacked layout mode and clear callback, retaining its existing filter callbacks. `CatalogToolbar` exposes result count, sort select, and mobile filter trigger. `CatalogFilterSidebar` is layout-only and desktop-visible. `CatalogFilterSheet` uses local draft filters and Sheet title/description; emits filters only on Apply. `CatalogPagination` wraps official pagination primitives with native callbacks and disabled bounds. `ProductGridState` uses official `Skeleton` and `Empty`; skeletons have `aria-hidden`, empty/error actions are real buttons. `ProductList` gets a controlled state mode so composition supplies count and empty/error feedback without duplicate announcements.

Add paired Paraglide messages for controls and states. Do not edit generated output.

**Step 4: Verify GREEN**

Run:

```bash
bun run check && bun run lint
```

Expected: pass.

**Step 5: Commit**

```bash
git add scripts/test-components-browser.sh src/lib/components/storefront/product messages
git commit -m "feat: add responsive catalog controls"
```

### Task 5: Compose catalog browser and stories

**Files:**

- Create: `src/lib/components/storefront/product/CatalogComposition.svelte`
- Create: `src/stories/storefront/CatalogToolbar.stories.svelte`
- Create: `src/stories/storefront/CatalogFilterSidebar.stories.svelte`
- Create: `src/stories/storefront/CatalogFilterSheet.stories.svelte`
- Create: `src/stories/storefront/CatalogPagination.stories.svelte`
- Create: `src/stories/storefront/ProductGridState.stories.svelte`
- Create: `src/stories/storefront/CatalogComposition.stories.svelte`
- Modify: `src/routes/layout.css` only if Tailwind source scanning needs a new component path
- Modify: `docs/roadmap.md`

**Step 1: Write failing interaction story/smoke expectations**

Add Storybook stories named Desktop, Mobile filters, Empty, Loading, and Error. Add browser assertions to click mobile filter trigger, select a category, Apply, Clear, go to next page, and Retry error.

**Step 2: Verify RED**

Run:

```bash
bash scripts/test-components-browser.sh
```

Expected: FAIL because composition story URLs are missing.

**Step 3: Implement composition**

`CatalogComposition` receives typed product/category/variant data, defaults to 12-item pages, derives visible products through `deriveCatalog`, resets page after sort/filter changes, and preserves local controls through loading/error state. Desktop presents a narrow sticky sidebar and product content; mobile hides sidebar and uses filter sheet. Keep it fixture-only and callback-driven. Add `@source` only if a new component directory is created; this task remains under existing `storefront/product` path.

**Step 4: Verify GREEN and inspect in browser**

Run serially:

```bash
bun run check
bun run lint
bun run format
bun run build-storybook
bun run test
```

Start Storybook and use `agent-browser` to verify Desktop, Mobile filters, Empty, Loading, and Error stories. Confirm sidebar does not render on mobile, mobile trigger does not render on desktop, controls remain keyboard accessible, and product cards display configuration variants.

**Step 5: Update roadmap and commit**

Keep Catalog route unchecked: route/SSR/URL state remains later. Add component-layer progress wording only.

```bash
git add docs/roadmap.md scripts/test-components-browser.sh src/lib/components/storefront/product src/stories/storefront
 git commit -m "feat: compose responsive PC catalog browser"
```

### Task 6: Final verification and review

**Files:**

- Review only: changed files from Tasks 1–5

**Step 1: Inspect diff and legacy branding**

Run:

```bash
git diff main...HEAD --check
git grep -n -i -E 'AI ?Jualan|aijualan' -- ':!.gitignore' || true
```

Expected: no whitespace errors or new legacy branding.

**Step 2: Run full quality gates serially**

```bash
bun run check
bun run lint
bun run format
bun run build-storybook
bun run test
```

Expected: all pass.

**Step 3: Perform browser verification**

Use local `agent-browser` on focused catalog stories; record successful desktop/mobile, empty/error/loading, filter Apply/Clear, sort, and pagination interactions.

**Step 4: Commit any review fixes**

```bash
git add <reviewed-files>
git commit -m "fix: polish catalog component states"
```
