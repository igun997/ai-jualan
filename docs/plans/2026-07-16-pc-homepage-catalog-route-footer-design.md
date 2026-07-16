# PC Homepage, Catalog Route, and Trust Footer Design

## Goal

Make Svelte Shopframe feel like a credible personal-computing retailer end-to-end. Recast homepage campaigns and navigation around laptops, desktops, components, and accessories; deliver an SSR catalog route; add a reusable trust-heavy footer.

## Homepage

Keep existing homepage composition and calm evidence-led visual language. Replace lifestyle campaign copy, imagery, category links, product rails, and editorial story with PC commerce data. Hero campaigns route to laptops and desktop PCs. Categories expose laptops, desktops, components, and accessories. Editorial content explains compatibility, warranty, and setup confidence rather than generic product materials. Fixture data remains typed and localized.

## Catalog Route

Create `/collections` as server-rendered fixture-backed catalog shell. Its URL owns `sort`, `category`, `variant`, `rating`, minimum/maximum price, and `page`. Server parses validated values, derives catalog results from explicit fixture data, and renders crawlable title, description, products, price evidence, canonical URL, and collection JSON-LD. Client interaction changes query state without persistence or APIs. Route passes stable props into existing `CatalogComposition` and preserves the visual/component boundary.

## Trust Footer

Create reusable `StorefrontFooter` under `src/lib/components/storefront/`. It receives typed promise cards, grouped links, payment labels, contact destination, copyright, and legal links. Desktop presents trust evidence first, then compact navigational groups. Mobile stacks evidence before collapsible or grouped links without custom keyboard behavior. Use existing primitives, semantic tokens, visible focus, descriptive labels, and existing Hugeicons. Footer has focused desktop/mobile Storybook stories and is composed by route-level storefront pages, not embedded in navigation.

## Verification

Add focused data/parser tests, footer stories, browser checks for mobile footer and catalog filters/pagination, and SSR checks showing catalog title/product/price before client JavaScript. Run Paraglide-backed commands serially and browser-verify local Storybook states.
