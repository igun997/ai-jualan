# Commerce UI Foundation Design

## Goal

Prepare local development tooling and introduce accessible, reusable native Svelte controls for common e-commerce workflows.

## Decisions

- Initialize Git in this workspace.
- Use Bun package manager (`bun.lock`).
- Install Husky and lint-staged. Pre-commit runs staged Prettier, `bun run check`, and `bun run lint`. Browser tests remain outside pre-commit to keep commits fast.
- Install `lucide-svelte`; icons inherit `currentColor`.
- Browser smoke tests use installed `agent-browser` against local Storybook at `http://127.0.0.1:6006` only.
- Do not create an application demo route. Stories are both component catalog and browser-test fixtures.

## Component architecture

Create public controls under `src/lib/components/ui/` and export them through a barrel module:

- `Button.svelte`
- `Checkbox.svelte`
- `Switch.svelte`
- `Input.svelte`
- `Textarea.svelte`

Controls retain native semantic elements and forward supported native attributes:

- Button: native `<button>`; variants `primary`, `secondary`, `outline`, `ghost`, and `danger`; sizes; leading/trailing icon snippets; disabled and loading states. Loading sets `aria-busy` and prevents interaction.
- Checkbox: native checkbox with associated label, hint/error description, disabled state, and two-way binding.
- Switch: native checkbox styled as a switch, with `role="switch"`, synchronized `aria-checked`, label, hint/error, disabled state, and two-way binding.
- Input and textarea: native controls with label, hint/error description, disabled state, leading/trailing icon snippets for Input, and two-way binding.

Shared visual language: neutral storefront palette, black primary surface, white outlined surface, gray disabled state, red error state, high-contrast focus ring, Lucide icons in `currentColor`.

## Stories and tests

Give each public component a Storybook CSF story file. Stories cover variants, sizes, icon usage, loading, disabled, errors, labels, checked values, and lengthy labels.

Add `scripts/test-components-browser.sh`. It starts Storybook on 127.0.0.1:6006, waits for readiness, drives component stories with `agent-browser`, asserts behavior and accessibility, then terminates Storybook using cleanup traps. Test failures include unavailable Storybook, missing named controls, activation while disabled/loading, failed check/switch transitions, failed field entry, or missing accessible names for icon-only buttons.

## Validation

Run `bun run check`, `bun run lint`, `bun run test:browser`, and Storybook build after implementation.
