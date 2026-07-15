# AI Development Guide

## UI components

- Use official `shadcn-svelte` components before custom markup. Registry config: `components.json`.
- Put reusable composed features in `src/lib/components/<feature>/`; keep primitive sources under `src/lib/components/ui/<primitive>/`.
- When a new component directory uses Tailwind utilities, add its explicit `@source` path to `src/routes/layout.css`; reload and verify its local Storybook story so utility classes generate in dev.
- Components accept typed data/callback props. Do not hardcode storefront labels, categories, results, or routes inside reusable components.
- Build responsive behavior into component APIs. Storefront navigation supports desktop mega menu and mobile rounded bottom navigation.
- Use semantic theme tokens (`bg-background`, `text-muted-foreground`, `border-border`), not raw color utilities.
- Use `cn` from `$lib/utils` for conditional class composition.
- Use configured Hugeicons imports; preserve accessible labels and image alt text.

## Storybook

- One story file per primitive or reusable feature under `src/stories/ui/` or `src/stories/storefront/`.
- One focused story per variant/state. Never combine all variants in one showcase story.
- Expose stable args and action callbacks through Storybook Controls/Actions. Include default, loading, error, disabled, populated, empty, desktop, and mobile states where relevant.
- Verify every story from the local Storybook URL before completion.

## Quality gates

Run after every UI change:

```sh
bun run check
bun run lint
bun run format
bun run build-storybook
```

Before completion also run `bun run test`. Do not claim UI complete without browser verification through local `agent-browser`.

## Files and generated code

- Do not hand-edit generated Paraglide output under `src/lib/paraglide/`.
- Regenerate Better Auth schema with `bun run auth:schema`; do not manually edit it.
- Keep secrets in ignored `.env`. Never print, commit, or copy secret values.
