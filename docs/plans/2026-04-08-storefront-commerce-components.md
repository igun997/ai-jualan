# Storefront Commerce Components Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Build composable, accessible, editorial storefront UI components with typed relational data, Storybook coverage, and browser-tested interaction.

**Architecture:** Shared storefront domain types define products, money, reviews, cart lines, and checkout data. Product, review, checkout, and marketing components consume those types through props and callbacks. TanStack Store owns shared interactive cart/checkout state; Storybook owns demo fixtures.

**Tech Stack:** Svelte 5, TypeScript, Tailwind CSS 4, shadcn-svelte, Hugeicons, TanStack Store, Storybook, Bun, agent-browser.

---

## Branch sequence

No worktrees or subagents. Create and merge these branches sequentially:

1. `feature/storefront-domain-product`
2. `feature/storefront-reviews-checkout`
3. `feature/storefront-marketing-motion`

## Task 1: Storefront domain model and money formatting

**Files:**

- Create: `src/lib/components/storefront/domain.ts`
- Create: `src/lib/components/storefront/fixtures.ts`
- Create: `src/lib/components/storefront/domain.test.ts`

1. Write tests for minor-unit price formatting, discount calculation, and product fixture validity.
2. Run `bun test`; verify failure before implementation.
3. Add typed `Money`, `Product`, `ProductVariant`, `Review`, `CartLine`, `Coupon`, `ShippingOption`, `PaymentMethod`, and checkout types.
4. Add IDR-only `formatMoney` using `Intl.NumberFormat` and reusable fixture products with categories, images, sales, variants, and ratings.
5. Run `bun run test`.
6. Commit: `feat: add storefront commerce domain`

## Task 2: Product Card

**Files:**

- Create: `src/lib/components/storefront/product/ProductCard.svelte`
- Create: `src/stories/storefront/ProductCard.stories.svelte`
- Test: browser scenario for default image, hover image, sale label, and product action

1. Create failing Storybook browser scenario for image swap and product callback.
2. Implement `ProductCard` props: `product`, `currency`, `onAddToCart`, `onSelect`.
3. Render primary/secondary image hover swap, discount, original/current price, sales, rating, variant labels, accessible product link, and reduced-motion-safe transitions.
4. Add Default, Sale, SoldOut, NoSecondaryImage, and Mobile stories with Controls/Actions.
5. Run `bun run test`, `bun run build-storybook`, agent-browser scenario.
6. Commit: `feat: add reusable product card`

## Task 3: Product List and filters

**Files:**

- Create: `src/lib/components/storefront/product/ProductList.svelte`
- Create: `src/lib/components/storefront/product/ProductFilters.svelte`
- Create: `src/stories/storefront/ProductList.stories.svelte`

1. Write failing browser scenario: select category, rating, price range, variant, and assert visible product count changes.
2. Add typed `ProductFilterState` and pure filter helper test.
3. Implement reusable controls for category, price, variants, and rating; list composes `ProductCard`.
4. Emit `onFiltersChange` and `onAddToCart`; add populated, filtered, empty, loading, desktop/mobile stories.
5. Run full quality gates and browser scenario.
6. Commit: `feat: add filterable product list`

## Task 4: Reviews and comments

**Files:**

- Create: `src/lib/components/storefront/review/CommentBox.svelte`
- Create: `src/lib/components/storefront/review/ReviewList.svelte`
- Create: `src/stories/storefront/ReviewList.stories.svelte`

1. Write browser scenario submitting comment text and star rating.
2. Implement typed comment draft callback, character-safe textarea, star input, validation/error state.
3. Implement review list with avatars, star display, date, comments, empty state, and `CommentBox` composition.
4. Add Controls/Actions plus empty/populated/mobile stories.
5. Run quality gates and browser scenario.
6. Commit: `feat: add storefront review components`

## Task 5: Cart and checkout journey

**Files:**

- Create: `src/lib/stores/checkout.ts`
- Create: `src/lib/components/storefront/checkout/CheckoutLines.svelte`
- Create: `src/lib/components/storefront/checkout/CheckoutSummary.svelte`
- Create: `src/lib/components/storefront/checkout/CouponForm.svelte`
- Create: `src/lib/components/storefront/checkout/ShippingSelector.svelte`
- Create: `src/lib/components/storefront/checkout/PaymentSelector.svelte`
- Create: `src/lib/components/storefront/checkout/CheckoutSuccess.svelte`
- Create: `src/stories/storefront/Checkout.stories.svelte`

1. Write TanStack Store tests for coupon, shipping, payment, totals, and paid state.
2. Implement typed checkout state/actions; no API or payment provider.
3. Build line items, totals, coupon field, shipping selection, payment selection, confirmation, and success greeting.
4. Add controlled callbacks for coupon apply, shipping/payment selection, and checkout completion.
5. Add full-flow Storybook state stories.
6. Browser E2E: add coupon, choose expedition, choose payment, complete payment, assert greeting.
7. Commit: `feat: add storefront checkout components`

## Task 6: Category carousel

**Files:**

- Create: `src/lib/components/storefront/product/CategoryCarousel.svelte`
- Create: `src/stories/storefront/CategoryCarousel.stories.svelte`

1. Write browser scenario for carousel next/previous and category callback.
2. Implement responsive scroll-snap carousel that composes `ProductCard`, with accessible labeled controls and reduced-motion behavior.
3. Add category loading/empty/populated desktop/mobile stories.
4. Run quality gates and browser scenario.
5. Commit: `feat: add category product carousel`

## Task 7: Editorial marketing motion

**Files:**

- Create: `src/lib/components/storefront/marketing/HeaderSlider.svelte`
- Create: `src/lib/components/storefront/marketing/MotionTypography.svelte`
- Create: `src/stories/storefront/HeaderSlider.stories.svelte`
- Create: `src/stories/storefront/MotionTypography.stories.svelte`

1. Write browser scenario for slide navigation and reduced-motion static rendering.
2. Implement header slider with image, overline, heading, CTA links, manual controls, autoplay pause on interaction, and accessible status.
3. Implement motion typography: type/slide entrance and blur-to-sharp reveal; disable animated transitions for reduced motion.
4. Add Controls/Actions and desktop/mobile/reduced-motion stories.
5. Run quality gates and browser scenarios.
6. Commit: `feat: add storefront editorial motion`

## Task 8: Integration and E2E regression

**Files:**

- Modify: `src/stories/storefront/StorefrontNav.stories.svelte`
- Create or modify: `scripts/test-storefront-browser.sh`
- Modify: `package.json`

1. Add a storefront composition story connecting nav search, product list, cart store, reviews, checkout, and category carousel through shared fixtures.
2. Add browser script that drives search, filter, add-to-cart, checkout, review submit, mobile overlay dismissal, and carousel interaction.
3. Run `bun run test`, browser storefront test, `bun run build-storybook`, and manual Storybook desktop/mobile checks.
4. Commit: `test: cover storefront component flows`
