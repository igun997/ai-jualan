# Customer Storefront Routes Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Deliver complete customer storefront routes—catalog, product detail, cart, checkout, and account—using reusable, localized Svelte components and fixture-backed repository contracts.

**Architecture:** Route server loads obtain serializable view data from typed repository interfaces. Existing product, review, cart, checkout, navigation, and homepage components remain reusable and receive route data/callbacks. New route composition stays in `src/routes`; shared feature composition stays in `src/lib/components/storefront/<feature>`. Fixture adapters remain API replacement seams.

**Tech Stack:** Svelte 5, SvelteKit SSR, TypeScript, Paraglide, TanStack Store, shadcn-svelte, Tailwind CSS 4, Better Auth, Storybook, Bun, agent-browser.

---

### Task 1: Unify cart state with storefront domain

**Files:**

- Modify: `src/lib/components/storefront/domain.ts`
- Modify: `src/lib/stores/cart.ts`
- Modify: `src/lib/components/storefront/CartPanel.svelte`
- Create: `src/lib/stores/cart.test.ts`
- Modify: `src/lib/components/storefront/StorefrontNav.svelte`
- Modify: `src/routes/+page.svelte`

**Step 1: Write failing cart-store tests**

Test that adding a `Product` with selected variant creates a `CartLine`, repeated adds merge matching product+variant quantities, totals use IDR minor units, and count sums quantities.

**Step 2: Run test red**

Run: `bun test src/lib/stores/cart.test.ts`

Expected: FAIL because current cart state uses floating USD-like items.

**Step 3: Implement minimal typed cart store**

Store `CartLine[]`; add actions for product/variant, removal, quantity update, clear, item count, and subtotal. Use `Money` plus `formatMoney`. Make `CartPanel` render variant/quantity/IDR total and navigate through passed checkout href/callback. Derive nav count from store. Wire homepage product rail callback to cart action.

**Step 4: Run test green**

Run: `bun test src/lib/stores/cart.test.ts`

Expected: PASS.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/domain.ts src/lib/stores/cart.ts src/lib/stores/cart.test.ts src/lib/components/storefront/CartPanel.svelte src/lib/components/storefront/StorefrontNav.svelte src/routes/+page.svelte
git commit -m "feat: unify storefront cart state"
```

### Task 2: Catalog query contract and fixture repository

**Files:**

- Create: `src/lib/server/storefront/catalog-repository.ts`
- Create: `src/lib/server/storefront/catalog-repository.test.ts`
- Create: `src/lib/components/storefront/catalog/query.ts`
- Create: `src/lib/components/storefront/catalog/query.test.ts`

**Step 1: Write failing tests**

Test URL query parsing/serialization for category, `minPrice`, `maxPrice`, rating, variant, sort, and page. Test catalog repository returns localized products, filter options, pagination metadata, and empty results for a valid unmatched filter.

**Step 2: Run tests red**

Run: `bun test src/lib/components/storefront/catalog/query.test.ts src/lib/server/storefront/catalog-repository.test.ts`

Expected: FAIL because modules do not exist.

**Step 3: Implement repository and URL helpers**

Add serializable `CatalogQuery`, `CatalogSort`, `CatalogPage`, and `CatalogResult` types. Clamp invalid query values to defaults. Fixture repository calls `createProducts(locale)`, uses existing `filterProducts`, sorts deterministically, and pages results. No HTTP/API code.

**Step 4: Run tests green**

Run same command. Expected: PASS.

**Step 5: Commit**

```bash
git add src/lib/components/storefront/catalog src/lib/server/storefront/catalog-repository.ts src/lib/server/storefront/catalog-repository.test.ts
git commit -m "feat: add catalog query repository"
```

### Task 3: Catalog composition, SSR route, and Storybook states

**Files:**

- Create: `src/lib/components/storefront/catalog/CatalogPage.svelte`
- Create: `src/lib/components/storefront/catalog/CatalogPagination.svelte`
- Create: `src/routes/collections/[[category]]/+page.server.ts`
- Create: `src/routes/collections/[[category]]/+page.svelte`
- Create: `src/stories/storefront/CatalogPage.stories.svelte`
- Modify: `src/routes/layout.css`

**Step 1: Create failing route/repository acceptance test**

Add assertions to repository test for category result title, empty result, and pagination link construction. Add catalog Storybook import before component exists.

**Step 2: Confirm red**

Run `bun test src/lib/server/storefront/catalog-repository.test.ts` and `bun run check`. Expected: unresolved `CatalogPage` until implementation.

**Step 3: Implement shared catalog composition**

Use existing `ProductFilters` and `ProductList`; add sort select, filter state summary, clear filters, semantic pagination, loading/empty/error props, and callbacks that build route URLs. Route server load parses query, returns result and localized metadata; page renders `StorefrontNav` and `CatalogPage`. All controls navigate by URL, not client-only filtering. Add `@source` for catalog path.

**Step 4: Add stories**

One story each: populated desktop, populated mobile, empty, loading, error. Expose callbacks as actions and stable args.

**Step 5: Verify**

Run `bun test src/lib/server/storefront/catalog-repository.test.ts && bun run check && bun run build-storybook`.

**Step 6: Commit**

```bash
git add src/lib/components/storefront/catalog src/routes/collections src/stories/storefront/CatalogPage.stories.svelte src/routes/layout.css
git commit -m "feat: add storefront catalog route"
```

### Task 4: Product detail repository and route composition

**Files:**

- Create: `src/lib/server/storefront/product-repository.ts`
- Create: `src/lib/server/storefront/product-repository.test.ts`
- Create: `src/lib/components/storefront/product/ProductDetail.svelte`
- Create: `src/lib/components/storefront/product/ProductGallery.svelte`
- Create: `src/routes/products/[slug]/+page.server.ts`
- Create: `src/routes/products/[slug]/+page.svelte`
- Create: `src/stories/storefront/ProductDetail.stories.svelte`
- Modify: `src/routes/layout.css`

**Step 1: Write failing repository tests**

Test valid slug returns product, reviews, and related products; unknown slug returns no result; localized copy is retained while IDs/prices stay canonical.

**Step 2: Run test red**

Run: `bun test src/lib/server/storefront/product-repository.test.ts`

Expected: FAIL because repository does not exist.

**Step 3: Implement repository and reusable product detail**

Create fixture adapter from shared products/reviews. `ProductGallery` has selected media with descriptive alt text. `ProductDetail` owns selected available variant, quantity bounded by stock, add-to-cart callback, visible stock/price/rating evidence, reviews, and related `CategoryCarousel`. It uses shadcn primitives and semantic tokens; no route/data literals inside component.

**Step 4: Implement SSR route and stories**

Route loads product or 404. Page passes shared cart callback and supplies localized product links. Stories: default, sale, sold-out, loading, error, desktop, mobile.

**Step 5: Verify green**

Run `bun test src/lib/server/storefront/product-repository.test.ts && bun run check && bun run build-storybook`.

**Step 6: Commit**

```bash
git add src/lib/server/storefront/product-repository.ts src/lib/server/storefront/product-repository.test.ts src/lib/components/storefront/product src/routes/products src/stories/storefront/ProductDetail.stories.svelte src/routes/layout.css
git commit -m "feat: add product detail route"
```

### Task 5: Cart page and checkout handoff

**Files:**

- Create: `src/lib/components/storefront/cart/CartPage.svelte`
- Create: `src/routes/cart/+page.svelte`
- Create: `src/routes/checkout/+page.svelte`
- Create: `src/lib/components/storefront/checkout/CheckoutPage.svelte`
- Create: `src/lib/components/storefront/checkout/AddressForm.svelte`
- Create: `src/lib/components/storefront/checkout/CheckoutReview.svelte`
- Create: `src/stories/storefront/CartPage.stories.svelte`
- Create: `src/stories/storefront/CheckoutPage.stories.svelte`
- Modify: `src/lib/stores/checkout.ts`
- Create: `src/lib/stores/checkout-flow.test.ts`
- Modify: `src/routes/layout.css`

**Step 1: Write failing checkout-flow tests**

Test cart subtotal sync, address validity requirement, shipping/payment selection, coupon total, and confirmed state only after valid review input.

**Step 2: Run test red**

Run: `bun test src/lib/stores/checkout-flow.test.ts`

Expected: FAIL because address/checkout-flow state does not exist.

**Step 3: Implement route compositions and minimal flow state**

`CartPage` displays editable lines, subtotal, empty state, and checkout link. Checkout initializes subtotal from cart. Address form uses native labels and validation. Checkout page stages address → delivery/payment → review → success, composes existing selectors/summary/coupon/success, and clears cart only on confirmation. Do not add payment persistence/API calls.

**Step 4: Stories**

Add focused empty, populated, desktop, mobile cart stories; add address, payment, review, success, loading/error checkout stories.

**Step 5: Verify green**

Run `bun test src/lib/stores/checkout-flow.test.ts && bun run check && bun run build-storybook`.

**Step 6: Commit**

```bash
git add src/lib/components/storefront/cart src/lib/components/storefront/checkout src/routes/cart src/routes/checkout src/lib/stores/checkout.ts src/lib/stores/checkout-flow.test.ts src/stories/storefront/CartPage.stories.svelte src/stories/storefront/CheckoutPage.stories.svelte src/routes/layout.css
git commit -m "feat: add cart and checkout routes"
```

### Task 6: Account fixture repository and protected customer routes

**Files:**

- Create: `src/lib/server/storefront/account-repository.ts`
- Create: `src/lib/server/storefront/account-repository.test.ts`
- Create: `src/lib/components/storefront/account/AccountPage.svelte`
- Create: `src/lib/components/storefront/account/AddressList.svelte`
- Create: `src/lib/components/storefront/account/OrderList.svelte`
- Create: `src/lib/components/storefront/account/Wishlist.svelte`
- Create: `src/routes/account/+page.server.ts`
- Create: `src/routes/account/+page.svelte`
- Create: `src/routes/account/orders/[id]/+page.server.ts`
- Create: `src/routes/account/orders/[id]/+page.svelte`
- Create: `src/routes/account/sign-in/+page.server.ts`
- Create: `src/routes/account/sign-in/+page.svelte`
- Create: `src/stories/storefront/AccountPage.stories.svelte`
- Modify: `src/routes/layout.css`

**Step 1: Write failing tests**

Test account fixture repository returns profile, addresses, orders, and wishlist for authenticated fixture identity. Test unknown order returns no result. Test protected-route helper redirects absent session to localized sign-in route.

**Step 2: Run red**

Run: `bun test src/lib/server/storefront/account-repository.test.ts`

Expected: FAIL because repository/helper does not exist.

**Step 3: Implement repository and components**

Use Better Auth server session in route load. Keep fixture data isolated behind repository. `AccountPage` composes profile, address list, orders, and wishlist with typed data and callbacks. Sign-in form uses Better Auth email/password client action only; register link uses existing demo auth route only if a production register API route is unavailable. Protected pages redirect unauthenticated visitors.

**Step 4: Implement pages and stories**

Build profile populated, addresses empty, orders empty/populated, wishlist empty/populated, loading/error/mobile stories. Order detail route renders only requested owned fixture order.

**Step 5: Verify green**

Run `bun test src/lib/server/storefront/account-repository.test.ts && bun run check && bun run build-storybook`.

**Step 6: Commit**

```bash
git add src/lib/server/storefront/account-repository.ts src/lib/server/storefront/account-repository.test.ts src/lib/components/storefront/account src/routes/account src/stories/storefront/AccountPage.stories.svelte src/routes/layout.css
git commit -m "feat: add customer account routes"
```

### Task 7: Route E2E, regressions, and user visual handoff

**Files:**

- Modify: `scripts/test-storefront-browser.sh`
- Modify: `scripts/test-components-browser.sh`
- Modify: `package.json`

**Step 1: Extend E2E script**

Use agent-browser against local dev server at desktop and mobile sizes. Verify catalog URL filter/sort/pagination, product gallery/variant/quantity, add to cart/nav count, cart quantity update, checkout address/shipping/payment/review/success, account redirect, and sign-in screen. Use explicit waits for Storybook component mount before querying `aria-current`.

**Step 2: Run E2E**

Run: `bun run test:storefront-browser && bun run test:browser`

Expected: PASS.

**Step 3: Run mandatory gates**

```bash
bun run check
bun run lint
bun run format
bun run build-storybook
bun run test
bun run test:storefront-browser
bun run test:browser
bun run build
```

**Step 4: Agent-browser visual verification**

Open production-like local app. Inspect desktop and mobile snapshots/screenshots for catalog → product → cart → checkout and account sign-in. Report paths and screenshots to user. Do not update roadmap checkbox yet.

**Step 5: Commit**

```bash
git add scripts/test-storefront-browser.sh scripts/test-components-browser.sh package.json
git commit -m "test: cover customer storefront routes"
```

### Task 8: Roadmap confirmation

**Files:**

- Modify: `docs/roadmap.md`

Only after user confirms browser-visible customer storefront behavior, mark catalog, product detail, checkout, and customer account route delivery items complete. Keep seller and backend items unchanged.
