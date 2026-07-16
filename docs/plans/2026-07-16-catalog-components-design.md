# Catalog Components Design

## Goal

Deliver reusable, fixture-backed catalog browsing components before route and server work. Desktop uses a persistent filter sidebar. Mobile uses a filter sheet. UI stays calm and evidence-led: clear result count, compact sorting, one product grid, and explicit empty/error recovery.

## Scope

In scope:

- Catalog toolbar with title, count, sort, and mobile filter trigger.
- Desktop filter sidebar plus mobile sheet sharing filter fields.
- Pagination controls.
- Product-grid loading, empty, and error states.
- Fixture-backed composed catalog state.
- Focused Storybook and browser coverage.

Out of scope:

- SSR route shell.
- URL query synchronization.
- Catalog repository, persistence, search service, or API integration.

## Component Architecture

Keep `ProductFilters.svelte` as the source of filter field behavior. Extend only its layout API if necessary so sidebar and sheet render identical category, variant, rating, and price controls without duplicating business logic.

Create these reusable storefront product components:

- `CatalogToolbar.svelte`: receives title, result count, selected sort, sort options, and filter trigger callback. Shows sort control on all widths; filter trigger only below desktop breakpoint.
- `CatalogFilterSidebar.svelte`: desktop-only structural wrapper with filters and an explicit clear callback. Sticky within catalog content, not viewport-global.
- `CatalogFilterSheet.svelte`: composes configured shadcn-svelte Sheet primitives and `ProductFilters`; owns temporary mobile draft state so Apply is intentional. Dismiss preserves applied filters. Clear resets draft and emits reset only on Apply.
- `CatalogPagination.svelte`: receives current page, total pages, page callback, and disabled state. Uses native button semantics and descriptive labels.
- `ProductGridState.svelte`: renders `loading`, `empty`, or `error` feedback. Loading uses shape-matched product card skeletons. Empty gives clear-filter action. Error gives retry callback.
- `CatalogComposition.svelte`: presentation composition. Owns local applied filter, sort, page, and loading/error state; derives filtered, sorted, paged products. Emits optional callbacks for future route integration.

`ProductList.svelte` remains product-card grid composition. It may gain an option to suppress its existing count/empty copy when controlled by `CatalogComposition`; no product card duplication.

## State and Data Flow

All state begins from typed fixture data and typed props. `CatalogComposition` accepts products, categories, variants, initial filters, sort options, page size, and callbacks. It applies filtering through existing `filterProducts`, then deterministic sorting and pagination.

Desktop sidebar changes apply immediately. Mobile sheet edits a local draft, then applies atomically. Any applied filter or sort change returns pagination to page one. Page changes preserve filters and sort. Empty result state offers a reset callback. Error state does not erase current controls or product context, allowing retry.

No query parameters, repository calls, storage, or new server modules in this slice. Future route work maps URL query state into these explicit props and maps callbacks back to navigation.

## Responsive and Accessibility Rules

Desktop catalog uses a restrained two-column layout: narrow sticky filter column and product content column. At mobile widths, sidebar disappears; toolbar exposes filter count and opens a right-side sheet. The sheet has a title, description, close control, focus trapping from existing primitive, and Apply/Clear actions. Do not add custom keyboard behavior.

Controls use configured shadcn-svelte primitives and semantic theme tokens. Product states retain labelled regions, buttons have visible labels, pagination communicates current page, and skeletons are hidden from assistive technology. New messages belong in both Paraglide catalogs; generated Paraglide files remain untouched.

## Stories and Verification

Add one focused Storybook story per meaningful state:

- toolbar default and mobile trigger;
- sidebar applied filters;
- sheet draft/apply behavior on mobile;
- pagination first, middle, and final page;
- grid loading, empty, and error;
- composed desktop populated, composed mobile filters, composed empty, and composed error.

Expose fixture props and action callbacks in controls. Extend browser smoke coverage for: opening mobile filters, applying a category filter, clearing filters, changing page, and retrying error state.

Run serially after UI changes:

```sh
bun run check
bun run lint
bun run format
bun run build-storybook
bun run test
```

Also verify stories with local `agent-browser` before completion.
