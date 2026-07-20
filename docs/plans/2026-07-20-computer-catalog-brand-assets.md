# Computer Catalog and Brand Assets Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans or subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Replace lifestyle fixtures with 24 bilingual computer products across eight categories, seeded Picsum placeholder images, updated computer-store homepage copy, and PNG Svelte Shopframe brand assets.

**Architecture:** Keep one typed fixture source in `src/lib/components/storefront/fixtures.ts`. Store stable product facts and seeded Picsum image URLs in code, resolve user-facing strings through Paraglide, and let existing repository/components consume unchanged `Product` contracts. Homepage fixture composes same products into computer-focused navigation, category entries, rails, and editorial sections. Brand exports live in `static/brand`.

**Tech Stack:** Svelte 5, SvelteKit, TypeScript, Paraglide, Bun test, Storybook, Picsum placeholder images, agent-browser.

---

### Task 1: Lock catalog contract with failing tests

**Files:**

- Modify: `src/lib/components/storefront/fixtures.test.ts`
- Modify: `src/lib/server/storefront/catalog-repository.test.ts`

**Steps:**

1. Add tests asserting exactly 24 products, eight expected category IDs, three products per category, unique IDs/slugs, seeded Picsum image URLs, positive prices, and locale-stable identity/images.
2. Update catalog repository expectation to filter `processor` in Indonesian and return three localized processor products.
3. Run `bun test src/lib/components/storefront/fixtures.test.ts src/lib/server/storefront/catalog-repository.test.ts`.
4. Confirm RED because current fixture has two lifestyle products and old categories.

### Task 2: Configure seeded Picsum placeholder imagery

**Files:**

**Steps:**

1. Define stable Picsum seed URLs for processor, motherboard, graphics card, memory, storage, PSU, PC case, and notebook fixtures.
2. Document that Picsum does not guarantee computer-specific photos.
3. Verify HTTP image responses in browser QA.
4. Keep descriptive alt text independent from placeholder subject matter.

### Task 3: Implement bilingual 24-product fixtures

**Files:**

- Modify: `messages/en.json`
- Modify: `messages/id.json`
- Modify: `src/lib/components/storefront/fixtures.ts`

**Steps:**

1. Add aligned English/Indonesian messages for eight category labels and 24 original product names.
2. Define 24 products, three per category, with realistic fictional IDR prices, compare-at prices where appropriate, stock, ratings, review/sales counts, and meaningful variants.
3. Point every product image to stable Picsum seed URLs.
4. Preserve stable IDs, slugs, image arrays, and product facts across locales.
5. Run `bun test src/lib/components/storefront/fixtures.test.ts src/lib/server/storefront/catalog-repository.test.ts`.
6. Confirm GREEN.
7. Run Paraglide compile through `bun run check` if generated message types require refresh; do not hand-edit generated output.

### Task 4: Lock and implement computer-focused homepage

**Files:**

- Modify: `src/lib/server/storefront/homepage-repository.test.ts`
- Modify: `messages/en.json`
- Modify: `messages/id.json`
- Modify: `src/lib/components/storefront/homepage/fixtures.ts`

**Steps:**

1. Add failing tests asserting eight homepage categories, eight navigation groups, seeded hero/editorial images, computer-focused links, and bilingual canonical product parity.
2. Run `bun test src/lib/server/storefront/homepage-repository.test.ts`; confirm RED.
3. Replace lifestyle homepage/nav messages with concise computer-retail copy in both locales.
4. Compose eight category navigation groups and category cards.
5. Use stable Picsum seed URLs for hero slides, Open Graph image, categories, and editorial section.
6. Build featured and best-selling rails from shared products.
7. Run homepage and fixture tests; confirm GREEN.

### Task 5: Export PNG brand assets and add Storybook stories

**Files:**

- Create: `static/brand/svelte-shopframe-logo.png`
- Create: `static/brand/svelte-shopframe-favicon-32.png`
- Create: `static/brand/svelte-shopframe-favicon-192.png`
- Modify: `src/routes/+layout.svelte`
- Create: `src/stories/storefront/BrandAssets.stories.svelte`

**Steps:**

1. Render existing `static/svelte-shopframe-mark.svg` into transparent PNG at 512, 192, and 32 pixels using available raster tooling.
2. Verify PNG dimensions, alpha behavior, and non-empty output.
3. Update root layout to use `/brand/svelte-shopframe-favicon-32.png` with PNG MIME type.
4. Add one focused Storybook story per state: default, dark surface, favicon scale.
5. Keep stories stable and asset-only; no custom hardcoded routing behavior.
6. Run Svelte autofixer on new/modified Svelte files and apply valid suggestions.

### Task 6: Align existing stories and tests with computer fixtures

**Files:**

- Modify affected files under `src/stories/storefront/`
- Modify: `src/lib/stores/cart.test.ts` only if old assumptions break
- Modify: `src/lib/components/storefront/product/filter.test.ts` only if old category assumptions break

**Steps:**

1. Run targeted tests and Storybook build to identify fixture-dependent failures.
2. Update story labels/filter categories from lifestyle concepts to computer categories while retaining one focused story per state.
3. Update only stale assertions; preserve behavior coverage.
4. Run `bun test` and `bun run build-storybook` until GREEN.

### Task 7: Format and static validation

**Files:**

- Modify formatting only where Prettier requires

**Steps:**

1. Run `bun run format`.
2. Run `bun run check`.
3. Run `bun run lint`.
4. Run `bun run build-storybook`.
5. Run `bun run test`.
6. Fix all errors and rerun failed gates.

### Task 8: Browser verification

**Files:**

- Modify source/tests only if browser verification exposes defects

**Steps:**

1. Start Storybook locally.
2. Use `agent-browser` to verify Brand Assets default/dark/favicon stories, Product Card, Catalog Page, and Homepage Composition.
3. Confirm all seeded Picsum images load, text fits, alt text exists, and no console errors occur.
4. Start storefront locally and run existing `bun run test:storefront-browser` or equivalent script.
5. Verify homepage, collection filter, search/cart interaction, PNG favicon, responsive layout, and zero broken images.
6. Run final `bun run test` after any browser-driven fix.

### Task 9: Final review

**Steps:**

1. Review `git diff` for proprietary copy/image leakage, generated-file edits, accidental dependency changes, and unrelated modifications.
2. Run code-intelligence change analysis if available; otherwise inspect exact changed files and impacted tests manually.
3. Run final full quality gates and record results.
4. Do not commit or push unless user explicitly requests it.
