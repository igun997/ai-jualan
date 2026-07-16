---
name: Svelte Shopframe
description: Calm, evidence-led e-commerce storefront for considered purchase decisions.
colors:
  background: 'oklch(1 0 0)'
  foreground: 'oklch(0.147 0.004 49.25)'
  primary: 'oklch(0.216 0.006 56.043)'
  primary-foreground: 'oklch(0.985 0.001 106.423)'
  secondary: 'oklch(0.97 0.001 106.424)'
  muted: 'oklch(0.97 0.001 106.424)'
  muted-foreground: 'oklch(0.553 0.013 58.071)'
  border: 'oklch(0.923 0.003 48.717)'
  ring: 'oklch(0.709 0.01 56.259)'
  destructive: 'oklch(0.577 0.245 27.325)'
  chart-amber: 'oklch(0.837 0.128 66.29)'
  chart-terracotta: 'oklch(0.705 0.213 47.604)'
typography:
  display:
    fontFamily: 'Merriweather Variable, serif'
    fontSize: '3.75rem'
    fontWeight: 400
    lineHeight: '1.25'
  headline:
    fontFamily: 'Merriweather Variable, serif'
    fontSize: '2.25rem'
    fontWeight: 400
    lineHeight: '1.25'
  title:
    fontFamily: 'Inter Variable, sans-serif'
    fontSize: '1rem'
    fontWeight: 600
    lineHeight: '1.25'
  body:
    fontFamily: 'Inter Variable, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: '1.5'
  label:
    fontFamily: 'Inter Variable, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 500
    lineHeight: '1.25'
    letterSpacing: '0.12em'
rounded:
  sm: '6px'
  md: '8px'
  lg: '10px'
  xl: '14px'
  2xl: '18px'
  3xl: '22px'
  pill: '9999px'
spacing:
  2: '8px'
  3: '12px'
  4: '16px'
  5: '20px'
  6: '24px'
  8: '32px'
  10: '40px'
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.primary-foreground}'
    typography: '{typography.body}'
    rounded: '{rounded.pill}'
    padding: '0 12px'
    height: '36px'
  button-outline:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
    typography: '{typography.body}'
    rounded: '{rounded.pill}'
    padding: '0 12px'
    height: '36px'
  input-default:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
    typography: '{typography.body}'
    rounded: '{rounded.pill}'
    padding: '0 12px'
    height: '36px'
  card-default:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
    rounded: '{rounded.2xl}'
    padding: '24px'
---

# Design System: Svelte Shopframe

## Overview

**Creative North Star: "The Considered Counter"**

Svelte Shopframe is premium retail without showroom theatre. It feels like standing at a well-kept counter with a knowledgeable seller: product photography carries desire; price, stock, delivery, variants, and reviews are arranged as calm evidence. The interface earns trust by making each next decision obvious, not by manufacturing urgency.

Use warm stone-tinted neutrals, familiar commerce affordances, and editorial moments reserved for campaign storytelling. Desktop navigation stays spacious; mobile navigation makes search and cart immediate. Details arrive progressively so browsing remains light and purchase commitment becomes informed.

**Key Characteristics:**

- Product imagery leads. Evidence supports.
- Familiar controls remove friction.
- Soft tonal layers separate work without visual noise.
- Motion orients, confirms, and respects reduced-motion preferences.
- Mobile actions remain thumb-reachable and explicit.

## Colors

Warm near-neutral surfaces keep attention on merchandise; near-black typography supplies confidence without harshness.

### Primary

- **Counter Ink:** primary action, selected state, and high-confidence commerce controls. It is never decorative.
- **Paper Light:** inverse text and high-contrast content on Counter Ink.

### Secondary

- **Warm Receipt:** quiet supporting surfaces, sale labels, secondary buttons, and restrained navigation hover states.

### Tertiary

- **Proof Amber:** chart and rating emphasis only. It supports product evidence and never competes with primary actions.
- **Terracotta Signal:** richer data emphasis when a second evidence series is needed.

### Neutral

- **Gallery Paper:** page and card surface. Preserve whitespace around photography and buying decisions.
- **Stone Type:** body text, headers, and durable commerce facts.
- **Soft Ledger:** muted labels, supporting metadata, and unavailable secondary detail.
- **Fine Rule:** low-contrast structural boundaries for forms, cards, and navigation.

### Named Rules

**The Evidence, Not Urgency Rule.** Use color to identify state and proof, never to simulate scarcity. A discount, low stock, or delivery message must remain factual and proportionate.

**The One Counter Rule.** Primary color belongs to decisive actions, current selection, and cart count. It must not become background decoration.

## Typography

**Display Font:** Merriweather Variable, serif
**Body Font:** Inter Variable, sans-serif

**Character:** Merriweather gives campaign headlines a composed editorial voice. Inter makes prices, product data, filters, and forms fast to scan. Display type belongs to promotional storytelling, never routine UI labels or transactional controls.

### Hierarchy

- **Display:** campaign hero titles and editorial moments only.
- **Headline:** page, collection, and major section headings.
- **Title:** product titles, section labels, checkout headings, and high-value controls.
- **Body:** product evidence, support copy, and interface content. Keep prose within 65–75ch.
- **Label:** category, metadata, and compact product facts. Uppercase only when it improves scanning, with tracked letterforms.

### Named Rules

**The Product Title Rule.** Product titles use Inter, not display serif. They must scan quickly beside price, variant, and review evidence.

## Elevation

Svelte Shopframe is flat by default. Surface separation comes from Gallery Paper, Fine Rule borders, and deliberate whitespace. Elevation appears only when a layer temporarily sits above shopping context, such as autocomplete, a cart panel, mobile navigation, or a sheet.

### Shadow Vocabulary

- **Context Lift** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): popovers, sheets, and mobile navigation while open or fixed.
- **Menu Lift** (`0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`): mega menus and temporary purchase context above page content.

### Named Rules

**The Surface Before Shadow Rule.** Add a tonal surface and border first. Add shadow only when spatial priority changes.

## Components

### Buttons

Calm, compact, and unmistakably actionable.

- **Shape:** fully rounded pill for standard actions; icon controls use same circular vocabulary.
- **Primary:** Counter Ink with Paper Light text. Use for add to cart, checkout continuation, and current high-confidence action.
- **Hover / Focus:** hover reduces primary contrast slightly; visible ring always remains. Active state moves by a single pixel only.
- **Secondary / Ghost:** Warm Receipt or transparent treatment for supporting actions. Never use a saturated inactive state.
- **Disabled:** reduced opacity and no pointer interaction. Disabled controls still preserve label clarity.

### Chips

Compact pills for sale, availability, filters, and product proof.

- **Style:** Warm Receipt fills or Fine Rule outlines, with stable text contrast.
- **State:** selected filters use Counter Ink; unselected filters remain quiet. Destructive states use text and tint, not a loud solid alert block.

### Cards / Containers

Cards frame discrete merchandise or grouped purchase evidence, never every piece of content.

- **Corner Style:** gently rounded product surfaces.
- **Background:** Gallery Paper with Fine Rule outline.
- **Shadow Strategy:** flat at rest; use elevation only for overlays and transient context.
- **Internal Padding:** product cards compress around image media and breathe around data.

### Inputs / Fields

Inputs are familiar, quiet, and immediately legible.

- **Style:** Gallery Paper with Fine Rule outline and pill shape.
- **Focus:** visible ring and border change; keyboard focus is never removed.
- **Error / Disabled:** destructive border and ring signal invalid state. Disabled fields reduce opacity without losing readability.

### Navigation

Desktop navigation keeps search, account, and cart in one predictable line; category exploration opens as a broad, structured menu. Mobile navigation is a rounded fixed rail with a visually elevated central search action. Cart becomes a desktop popover or mobile sheet, never a new unknown interaction model.

### Product Card

Product photography fills a tall retail frame. Category, sold count, title, price, compare-at price, rating, variants, and purchase action follow in reading order. Secondary imagery crossfades on hover and stays static for reduced motion. Every image has descriptive alternative text; decorative secondary imagery remains silent.

## Do's and Don'ts

### Do:

- **Do** let product photography and clear editorial hierarchy carry attention.
- **Do** reveal price, variants, stock, delivery, and review evidence progressively.
- **Do** use existing shadcn-svelte primitives and Hugeicons before introducing a one-off control.
- **Do** retain visible keyboard focus, semantic labels, descriptive image alternatives, touch-friendly targets, and reduced-motion behavior.
- **Do** use skeleton states for loading and instructional empty states for no-result conditions.
- **Do** reserve serif typography for campaign and editorial headings; keep purchase and interface language in Inter.

### Don't:

- **Don't** create generic marketplace density. Remove competing labels before adding another card, badge, or filter.
- **Don't** use loud discount spam. Discounts must be factual proof, not page-level visual pressure.
- **Don't** use decorative glassmorphism.
- **Don't** use colored side-stripe borders wider than a single pixel.
- **Don't** use gradient text, hero-metric templates, or repeated identical card grids.
- **Don't** animate layout, use bounce or elastic easing, or choreograph routine page loads.
- **Don't** invent unfamiliar commerce controls when standard navigation, filters, fields, sheets, and buttons already solve the task.
