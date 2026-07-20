# Customer Storefront Routes Design

## Goal

Deliver customer storefront workflows before backend contracts: catalog discovery, product detail, cart, checkout, and account screens. Reuse existing storefront primitives and feature components whenever their typed APIs fit; extend or add only where route behavior needs it.

## Delivery strategy

Use vertical route slices in dependency order:

1. Catalog discovery makes existing filters and product list reachable.
2. Product detail makes homepage product links and catalog selection reachable.
3. Shared cart wiring makes homepage/product purchase actions consistent.
4. Cart and checkout compose existing checkout controls into customer flow.
5. Account screens expose Better Auth entry points plus fixture-backed customer data.

Avoid backend-first work. Route server loads consume typed repository interfaces with fixture adapters; backend API adapters replace fixture implementations later without changing component contracts.

## Routes and ownership

### Catalog: `/collections/[[category]]`

Server load parses category, price, rating, variant, sort, and page from URL. It returns typed products, filter options, pagination, canonical metadata, and an explicit load state. Filter and sort controls replace URL state; pagination uses navigable links. Route handles loading, empty, and error composition.

### Product: `/products/[slug]`

Server load returns product detail, reviews, related products, metadata, and explicit not-found result. Detail composition owns gallery selection, variant selection, quantity, stock feedback, add-to-cart confirmation, review list, and related product rail. It reuses shared product, review, cart, money, and carousel contracts.

### Cart and checkout: `/cart`, `/checkout`

Cart state uses the shared `CartLine` and `Money` types. Header count derives from TanStack Store. Homepage and product detail call one cart action shape. Cart page allows quantity updates/removal and navigates to checkout. Checkout owns local address/step state and composes shipping, payment, coupon, summary, review, and confirmation UI. No payment or order API is introduced.

### Account: `/account/*`

Better Auth remains session authority. Account routes expose sign-in/register, profile, addresses, order list/detail, and wishlist UI. Account-specific data comes from a typed fixture repository pending backend delivery. Protected account routes redirect to sign-in when no session exists.

## Component boundaries

Reusable feature components live in `src/lib/components/storefront/<feature>/`, use typed props and callbacks, retain generic labels/data as consumer input, use shadcn-svelte primitives, semantic Tailwind theme tokens, `cn`, Hugeicons, and accessible labels. Route-only data shaping and navigation remain in `src/routes/`. Add explicit `@source` entries in `src/routes/layout.css` for every newly added Tailwind component directory.

## Validation

Use TDD for repositories, URL parsing, cart state, and account access rules. Create one focused Storybook story per default, loading, error, empty, populated, desktop, and mobile state where relevant. Run `bun run check`, `bun run lint`, `bun run format`, `bun run build-storybook`, and `bun run test`. Run agent-browser E2E against desktop and mobile catalog → product → cart → checkout, plus account sign-in/protected route behavior. Keep `docs/roadmap.md` unchecked until user confirms visual behavior.
