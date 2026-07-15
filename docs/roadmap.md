# AI Jualan Roadmap

## Delivery order

Frontend validates customer and seller workflows before backend contracts. Each reusable component includes focused Storybook documentation, Controls/Actions, responsive states, and browser verification.

## 1. Customer storefront

1. Homepage composition: hero, campaign banners, categories, featured and recently viewed products.
2. Product discovery: catalog grid, search results page, filters, sort, pagination, loading, empty, and error states.
3. Product detail: media gallery, variant selection, stock state, quantity, add-to-cart feedback, related products.
4. Purchase journey: cart page, shipping address, delivery choice, payment method, review, order confirmation.
5. Customer account: authentication UI, profile, addresses, order history/detail, wishlist.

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
