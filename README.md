# Svelte Shopframe

Composable e-commerce frontend built with SvelteKit. Current focus: responsive customer storefront, then seller dashboard. Backend follows after frontend workflows are validated.

## Stack

- Svelte 5 + SvelteKit
- Tailwind CSS 4 + shadcn-svelte
- Storybook 10
- TanStack Store for shared client state
- Better Auth, Drizzle, MySQL, Paraglide
- Bun, ESLint, Prettier, Husky

## Start

```sh
bun install
bun run dev
```

Storybook:

```sh
bun run storybook
```

## Language

Paraglide serves English at canonical paths and Indonesian under `/id/...`. Set `DEFAULT_LOCALE` in ignored `.env` to select first root visit behavior:

```sh
DEFAULT_LOCALE="en" # `/` serves English
# DEFAULT_LOCALE="id" # `/` redirects to `/id/`
```

Language controls preserve current route, query, and hash. A switch choice persists in the `SVELTE_SHOPFRAME_LOCALE` cookie.

## Quality gates

```sh
bun run test
bun run test:browser
bun run test:storefront-browser
bun run build-storybook
bun run build
```

`bun run test` runs checks, formatting validation, and linting. Pre-commit runs lint-staged plus this test suite.

## UI conventions

- Reusable components accept typed props and callbacks; production data stays outside components.
- Every component ships with focused Storybook states, Controls, Actions, and responsive stories for composed UI.
- Shared client state uses TanStack Store.
- Storefront dropdowns and overlays close on outside click and Escape.

## Roadmap

### Phase 1 — Customer storefront

- [x] Shared UI primitives and Storybook catalog
- [x] Responsive navigation, mega menu, autocomplete search, cart panel
- [x] Homepage: SSR hero, promos, categories, product rails, editorial content, newsletter, SEO metadata
- [ ] Product catalog: grid, filters, sort, pagination, loading/empty states
- [ ] Product detail: gallery, variants, quantity, related products
- [ ] Cart and checkout screens: shipping, payment, confirmation
- [ ] Account screens: sign-in, profile, orders, addresses, wishlist

### Phase 2 — Seller dashboard

- [ ] Responsive dashboard shell and navigation
- [ ] Overview: metrics, sales charts, activity
- [ ] Product management: CRUD, variants, media, inventory
- [ ] Orders: list, detail, fulfillment states
- [ ] Customers, discounts, store settings

### Phase 3 — Backend

- [ ] Auth and account APIs
- [ ] Catalog, product, and search APIs
- [ ] Cart, checkout, payment, and order services
- [ ] Seller permissions, inventory, fulfillment
- [ ] Media, analytics, notifications

Full implementation sequence: [`docs/roadmap.md`](docs/roadmap.md).
