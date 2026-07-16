# Svelte Shopframe Roadmap

## Delivery order

Frontend validates customer and seller workflows before backend contracts. Each reusable component includes focused Storybook documentation, Controls/Actions, responsive states, and browser verification.

## 1. Customer storefront

### Complete component foundation

- [x] Shared commerce domain: money, product, variant, review, cart, shipping, payment types.
- [x] Product Card: sale price, stock, sales, rating, variants, hover image, responsive fill layout.
- [x] Product discovery: typed category, price, variant, and rating filtering with configurable grids.
- [x] Category Carousel: scroll snap, accessible controls, shared Product Card composition.
- [x] Storefront search: local/async autocomplete with brand and product results.
- [x] Cart: TanStack Store-backed cart panel, desktop dropdown, mobile full-screen sheet.
- [x] Reviews: review list, avatars, stars, comment form, helpful empty state.
- [x] Checkout UI: summary, coupon, shipping, payment selection, success state, TanStack checkout store.
- [x] Editorial marketing: header slider and reduced-motion-safe typography reveal.

### Route delivery

- [x] Homepage: SSR campaign banners, category discovery, featured/recently viewed rails, editorial content, service promises, newsletter, typed localized trust footer, SEO metadata, and browser regression coverage.
- [x] Catalog route foundation: SSR collection shell, responsive filter sheet/sidebar modes, sorting, pagination, skeleton/loading, empty, and error states.
- [ ] Catalog route URL state: map sort, filters, and pagination between controls and query parameters.
- [ ] Product detail route: media gallery, variant and quantity selection, add-to-cart feedback, related products.
- [ ] Checkout route: cart-to-checkout handoff, address capture, step navigation, review confirmation, and success state.
- [ ] Customer account: authentication UI, profile, addresses, order history/detail, wishlist.

## 2. Seller dashboard

1. Dashboard shell: responsive sidebar, top bar, breadcrumbs, profile controls.
2. Overview: sales KPIs, recent orders, inventory alerts, charts.
3. Catalog operations: product list, create/edit, variants, media, inventory adjustments.
4. Order operations: order list, order detail, fulfillment workflow, refunds/cancellations states.
5. Store operations: customers, discounts, shipping, taxes, payment and storefront settings.

## 3. Backend

1. Data model and auth: accounts, roles, sellers, stores, catalog entities.
2. Catalog/search APIs: products, categories, variants, media, search indexing.
3. Commerce APIs: carts, pricing, checkout, payments, orders.
4. Seller APIs: inventory, fulfillment, discounts, reporting.
5. Platform operations: media processing, notifications, audit events, analytics.

## Definition of done

- Typed reusable API and accessible UI behavior.
- Focused Storybook stories with Controls and Actions.
- Mobile and desktop visual checks for composed UI.
- `bun run test` and `bun run build-storybook` pass.
- Browser interaction verifies primary behavior.
