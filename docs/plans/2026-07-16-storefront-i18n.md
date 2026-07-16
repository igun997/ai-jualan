# Storefront Bilingual Internationalization Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Render every current Svelte Shopframe user-facing surface in English and Indonesian, switchable with localized URLs and an environment-controlled root-language default.

**Architecture:** Keep Paraglide as translation source; never edit generated `src/lib/paraglide/`. Canonical English remains Paraglide base locale; Indonesian uses `/id/...`. `DEFAULT_LOCALE` selects root behavior: `en` serves `/`, while `id` redirects `/` to `/id/` so a root visit renders Indonesian. Storefront data stays canonical in typed fixtures; locale-specific fixture factories and message functions supply translated metadata and copy at request/render time. A reusable switcher emits localized links that preserve current path, query, and hash.

**Tech Stack:** SvelteKit SSR, Svelte 5, Paraglide JS, TypeScript, Bun test, Storybook, agent-browser.

---

### Task 1: Add locale policy and default-root behavior

**Files:**

- Create: `src/lib/server/i18n/default-locale.ts`
- Create: `src/lib/server/i18n/default-locale.test.ts`
- Modify: `src/hooks.server.ts`
- Modify: `.env.example`
- Modify: local ignored `.env` only when `DEFAULT_LOCALE` is absent

**Step 1: Write failing locale-policy tests**

Test `resolveDefaultLocale` directly. It must return `en` for `undefined`, `en`, whitespace, and unsupported values; return `id` for `id`. This keeps deployment configuration closed over supported Paraglide locales.

```ts
import { expect, test } from 'bun:test';
import { resolveDefaultLocale } from './default-locale';

test('uses English for an absent or unsupported default locale', () => {
	expect(resolveDefaultLocale()).toBe('en');
	expect(resolveDefaultLocale('fr')).toBe('en');
});

test('accepts Indonesian as root default locale', () => {
	expect(resolveDefaultLocale('id')).toBe('id');
});
```

**Step 2: Run test to verify failure**

Run: `bun test src/lib/server/i18n/default-locale.test.ts`

Expected: FAIL because module does not exist.

**Step 3: Implement environment parser**

Create `resolveDefaultLocale(value?: string): 'en' | 'id'`. Default its argument to `env.DEFAULT_LOCALE` from `$env/dynamic/private`; do not expose secrets or read `.env` manually. Add `DEFAULT_LOCALE="en"` with explanation to `.env.example`. If ignored local `.env` lacks this key, append `DEFAULT_LOCALE="en"` without reading or printing other values.

**Step 4: Redirect root before Paraglide middleware**

Add first `Handle` in `src/hooks.server.ts`. For a root-path request only, return a temporary redirect to `/id/` when `resolveDefaultLocale() === 'id'`; otherwise call `resolve`. Keep Paraglide middleware next so it establishes locale context from URL. Do not redirect explicit `/id/...` paths, API/static assets, or any non-root route.

Reason: Paraglide's static `baseLocale` determines URL shape at compile time. Redirecting only `/` provides an environment-controlled default without generating/modifying runtime files.

**Step 5: Run focused tests**

Run: `bun test src/lib/server/i18n/default-locale.test.ts`

Expected: PASS.

**Step 6: Commit**

```bash
git add src/lib/server/i18n/default-locale.ts src/lib/server/i18n/default-locale.test.ts src/hooks.server.ts .env.example
git commit -m "feat: configure storefront default locale"
```

### Task 2: Define complete bilingual message catalog

**Files:**

- Modify: `messages/en.json`
- Modify: `messages/id.json`
- Create: `src/lib/i18n/messages.test.ts`

**Step 1: Write failing message-catalog parity test**

Read both source JSON files (not generated output). Assert identical sorted keys, every value non-empty, and both locales retain `hello_world`. This test must cover every message key added in this task.

```ts
const english = await Bun.file('messages/en.json').json();
const indonesian = await Bun.file('messages/id.json').json();
expect(Object.keys(indonesian).sort()).toEqual(Object.keys(english).sort());
expect(Object.values(indonesian).every((message) => message.length > 0)).toBe(true);
```

**Step 2: Run test to verify failure**

Run: `bun test src/lib/i18n/messages.test.ts`

Expected: FAIL before Indonesian and English catalogs have matching storefront keys.

**Step 3: Add source messages by surface**

Add typed Paraglide keys for all current app-owned visible and accessible copy:

- Language switcher labels, language names, and active-language state.
- Navigation: shop/search/cart/account/home/help, sheet titles/descriptions, search empty/loading/start-typing states, and mobile navigation labels.
- Homepage: hero, promotional strip, categories, rails, editorial block, service promises, newsletter labels/errors/success, metadata title/description.
- Product discovery: filter names/options, product count with `{count}`, no-results message, sale/sold-out state, carousel labels and controls.
- Cart and checkout: empty cart, remove, subtotal, coupon, shipping/payment/summary/discount/total/success states.
- Reviews: review headings, empty state, form labels, rating accessible names with `{value}`, validation strings.
- Shared local primitives: sheet close label and spinner loading label.
- Current root error page and maintained demo/auth labels.

Use interpolation for variable values only (`{count}`, `{orderId}`, `{value}`, `{name}`, `{userId}`). Keep product identities, image alt text, navigation objects, and editorial content in typed locale factories rather than hardcoding them inside reusable components.

**Step 4: Compile Paraglide and run catalog test**

Run: `bun run paraglide:compile && bun test src/lib/i18n/messages.test.ts`

Expected: compile succeeds; parity test passes.

**Step 5: Commit**

```bash
git add messages/en.json messages/id.json src/lib/i18n/messages.test.ts
git commit -m "feat: add storefront English and Indonesian messages"
```

### Task 3: Localize storefront content data and SEO metadata

**Files:**

- Modify: `src/lib/components/storefront/fixtures.ts`
- Modify: `src/lib/components/storefront/homepage/fixtures.ts`
- Modify: `src/lib/server/storefront/homepage-repository.ts`
- Modify: `src/lib/server/storefront/homepage-repository.test.ts`
- Modify: `src/routes/+page.server.ts`
- Modify: `src/routes/+page.svelte`

**Step 1: Add failing repository locale tests**

Change `getHomepage` to accept explicit locale input. Assert English and Indonesian results differ for title, hero copy, category labels, newsletter feedback, and metadata description while retaining canonical product ids/slugs/image URLs. Assert localized canonical paths are `/` for English and `/id/` for Indonesian.

**Step 2: Run test to verify failure**

Run: `bun test src/lib/server/storefront/homepage-repository.test.ts`

Expected: FAIL because repository currently returns one English constant.

**Step 3: Replace shared content constants with locale factories**

Export `createProducts(locale)` and `createHomepageFixture(locale)` functions. Call generated Paraglide messages with explicit `{ locale }` options inside these factories. Preserve existing domain types, serializability, canonical internal hrefs, IDs, images, prices, ratings, stock, and callbacks. Do not store translated strings in state or add persistence/API calls.

**Step 4: Make SSR route locale-aware**

Use Paraglide `getLocale()` inside `+page.server.ts` after middleware has established request context. Call `getHomepage(locale)`. Build canonical and Open Graph URLs from `localizeHref(homepage.meta.canonicalPath, { locale })`; metadata copy comes from localized fixture data. Add `<link rel="alternate" hreflang="en">`, `<link rel="alternate" hreflang="id">`, and `x-default` links to route head using canonical origin and localized URLs.

**Step 5: Run focused repository test**

Run: `bun test src/lib/server/storefront/homepage-repository.test.ts`

Expected: PASS.

**Step 6: Commit**

```bash
git add src/lib/components/storefront/fixtures.ts src/lib/components/storefront/homepage/fixtures.ts src/lib/server/storefront/homepage-repository.ts src/lib/server/storefront/homepage-repository.test.ts src/routes/+page.server.ts src/routes/+page.svelte
git commit -m "feat: localize storefront homepage data"
```

### Task 4: Add reusable localized URL and language-switching components

**Files:**

- Create: `src/lib/i18n/links.ts`
- Create: `src/lib/i18n/links.test.ts`
- Create: `src/lib/components/storefront/LanguageSwitcher.svelte`
- Create: `src/stories/storefront/LanguageSwitcher.stories.svelte`
- Modify: `src/lib/components/storefront/StorefrontNav.svelte`
- Modify: `src/routes/+layout.svelte`

**Step 1: Write failing localized-link tests**

Test helper behavior using current locale arguments: internal `/collections/travel?sort=latest#grid` becomes `/id/collections/travel?sort=latest#grid` for Indonesian; English resolves to canonical unprefixed URL; external URLs, anchors, `mailto:`, and `tel:` remain unchanged.

**Step 2: Run test to verify failure**

Run: `bun test src/lib/i18n/links.test.ts`

Expected: FAIL because helper does not exist.

**Step 3: Implement safe internal-link helper**

Create `localizeInternalHref(href, locale?)`. Use Paraglide `localizeHref` only for root-relative site routes; preserve external and non-navigation protocols. Keep function pure except Paraglide locale resolution when optional locale omitted.

**Step 4: Implement language switcher**

Render semantic `nav` labeled from messages with two visible text links (`EN`, `ID`). Accept `currentPath` and `currentLocale` props for Storybook determinism; use helper with explicit target locale. Mark active locale with `aria-current="page"`. Add English-active and Indonesian-active focused stories. Add it to desktop StorefrontNav and mobile Shop/Help sheet content; remove layout's hidden locale links once visible controls exist.

**Step 5: Run focused tests and Storybook check**

Run: `bun test src/lib/i18n/links.test.ts && bun run check`

Expected: PASS.

**Step 6: Commit**

```bash
git add src/lib/i18n/links.ts src/lib/i18n/links.test.ts src/lib/components/storefront/LanguageSwitcher.svelte src/stories/storefront/LanguageSwitcher.stories.svelte src/lib/components/storefront/StorefrontNav.svelte src/routes/+layout.svelte
git commit -m "feat: add localized storefront navigation"
```

### Task 5: Replace all app-owned user-visible component literals

**Files:**

- Modify: `src/lib/components/storefront/CartPanel.svelte`
- Modify: `src/lib/components/storefront/StorefrontNav.svelte`
- Modify: `src/lib/components/storefront/product/{ProductCard,ProductList,ProductFilters,CategoryCarousel}.svelte`
- Modify: `src/lib/components/storefront/review/{CommentBox,ReviewList}.svelte`
- Modify: `src/lib/components/storefront/checkout/{CheckoutSuccess,CheckoutSummary,CouponForm,ShippingSelector,PaymentSelector}.svelte`
- Modify: `src/lib/components/storefront/marketing/HeaderSlider.svelte`
- Modify: `src/lib/components/storefront/homepage/{PromoStrip,CategoryEntryGrid,EditorialStory,ProductRail,NewsletterSignup,ServicePromiseList,HomepageComposition}.svelte`
- Modify: `src/lib/components/ui/{spinner/spinner,sheet/sheet-content}.svelte`
- Modify: `src/routes/+error.svelte`
- Modify: `src/routes/demo/+page.svelte`
- Modify: `src/routes/demo/better-auth/{+page,+page.server,login/+page}.svelte`

**Step 1: Add failing browser assertions**

Extend `scripts/test-storefront-browser.sh` to start with `DEFAULT_LOCALE=id`, open `/`, assert redirect to `/id/`, Indonesian `<html lang="id">`, Indonesian hero/control/newsletter/search copy, localized internal category href, and Indonesian-active language switcher. Switch to English using visible language control and assert canonical `/`, English copy, and `lang="en"`. Keep current hero, rail, newsletter validation, mobile search, keyboard reachability, and browser-console checks in both localized states.

**Step 2: Run browser script to verify failure**

Run: `bun run test:storefront-browser`

Expected: FAIL until localized messages, route links, and switcher exist.

**Step 3: Localize literals and all internal storefront anchors**

Import generated `messages` only from `$lib/paraglide/messages`; never edit generated files. Replace each app-owned visible literal, accessible name, placeholder, status, empty state, and control text with a message function. Use interpolated keys for dynamic values. Route all root-relative storefront anchors through `localizeInternalHref` so navigation retains active locale. Keep supplied consumer props as props: reusable components must not translate consumer-owned labels, category data, or callbacks internally.

For local primitives with generic strings, provide translation-backed defaults without breaking caller overrides. Use locale-aware `Intl.NumberFormat` where product/cart prices are rendered; preserve IDR currency domain behavior.

**Step 4: Update stories and exact assertions**

Retain existing focused stories. Update text-based Storybook/browser expectations to match chosen locale explicitly. Add language-switcher stories; do not combine variants in a single showcase story.

**Step 5: Run browser verification**

Run: `bun run test:storefront-browser`

Expected: PASS with Indonesian root redirect, reliable locale switching, and no browser errors.

**Step 6: Commit**

```bash
git add src/lib/components src/routes src/stories/storefront scripts/test-storefront-browser.sh
git commit -m "feat: translate storefront components"
```

### Task 6: Full serialized verification and docs

**Files:**

- Modify: `README.md` or `docs/roadmap.md` only if environment setup needs an existing documented home

**Step 1: Document runtime setting**

Document `DEFAULT_LOCALE=en|id`, its default/fallback behavior, and that `DEFAULT_LOCALE=id` redirects root visits to `/id/`. State that language-specific routes are canonical and links preserve locale.

**Step 2: Run full quality gates serially**

Do not parallelize these commands because each invokes Paraglide compilation and shares generated output:

```bash
bun run test
bun run test:browser
bun run test:storefront-browser
bun run build-storybook
bun run build
```

Expected: every command exits 0.

**Step 3: Browser visual verification**

Start local development server with `DEFAULT_LOCALE=id`. Use agent-browser desktop and mobile viewports to inspect `/` (redirects to Indonesian), switch to English, and confirm visual language switcher, no clipping, keyboard focus, and no console errors.

**Step 4: Commit**

```bash
git add .env.example README.md docs/roadmap.md
git commit -m "docs: document storefront locale configuration"
```
