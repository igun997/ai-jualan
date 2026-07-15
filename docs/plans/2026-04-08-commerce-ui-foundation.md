# Commerce UI Foundation Implementation Plan

> **REQUIRED SUB-SKILL:** Use the executing-plans skill to implement this plan task-by-task.

**Goal:** Set up local development guardrails and ship accessible, neutral e-commerce controls with Storybook catalog and local agent-browser smoke coverage.

**Architecture:** Public Svelte controls live under `$lib/components/ui` and are exposed through one barrel module. Each keeps native HTML semantics while adding presentation, labels/descriptions, state decorations, and optional Lucide icon snippets. Storybook stories are component documentation and browser-test fixtures; no app demo route is added.

**Tech Stack:** Svelte 5, TypeScript, Tailwind CSS 4, Storybook 10, Bun, Husky, lint-staged, lucide-svelte, agent-browser.

---

### Task 1: Establish Git-aware developer guardrails

**Files:**

- Modify: `package.json`
- Modify: `bun.lock`
- Create: `.husky/pre-commit`
- Create: `.lintstagedrc.json`

**Step 1: Capture baseline failures**

Run: `bun run check && bun run lint`

Expected: current project passes, or record pre-existing failure before changes.

**Step 2: Install hook and icon dependencies**

Run:

```bash
bun add lucide-svelte
bun add -d husky lint-staged
bunx husky init
```

**Step 3: Configure scripts and staged formatting**

Set scripts:

```json
{
	"test": "bun run check && bun run lint",
	"test:browser": "bash scripts/test-components-browser.sh"
}
```

Create `.lintstagedrc.json`:

```json
{
	"*": "prettier --ignore-unknown --write"
}
```

Set `.husky/pre-commit`:

```sh
bunx lint-staged
bun run test
```

Make hook executable.

**Step 4: Verify hook components**

Run: `bunx lint-staged && bun run test`

Expected: exit 0. Do not run browser smoke from pre-commit.

**Step 5: Commit**

```bash
git add package.json bun.lock .husky/pre-commit .lintstagedrc.json
git commit -m "chore: add development guardrails"
```

### Task 2: Create shared UI primitives and public exports

**Files:**

- Create: `src/lib/components/ui/utils.ts`
- Create: `src/lib/components/ui/index.ts`
- Modify: `src/lib/index.ts`

**Step 1: Create failing consumer-check fixture**

Create `src/stories/ui-imports.stories.svelte` that imports all eventual public symbols from `$lib/components/ui`. Initially, `bun run check` must fail because module does not exist.

**Step 2: Add minimal utilities**

Create `utils.ts` with:

```ts
export function cn(...classes: Array<string | false | null | undefined>) {
	return classes.filter(Boolean).join(' ');
}

export function descriptionIds(...ids: Array<string | undefined>) {
	return ids.filter(Boolean).join(' ') || undefined;
}
```

Create `index.ts` re-exporting each public component as it is added. Re-export UI module from `src/lib/index.ts` only if existing package-barrel convention proves safe; otherwise leave `$lib/components/ui` as public entrypoint.

**Step 3: Verify minimal import contract**

Run: `bun run check`

Expected: still fails until controls exist; preserve fixture for final check.

**Step 4: Commit scaffold**

```bash
git add src/lib/components/ui src/lib/index.ts src/stories/ui-imports.stories.svelte
git commit -m "feat: scaffold commerce UI module"
```

### Task 3: Implement Button with decorated states and stories

**Files:**

- Create: `src/lib/components/ui/Button.svelte`
- Create: `src/lib/components/ui/Button.stories.svelte`
- Modify: `src/lib/components/ui/index.ts`

**Step 1: Write failing browser scenario**

Add button section to `scripts/test-components-browser.sh` that opens Button interaction story, activates enabled button, verifies visible activation count changes, verifies loading/disabled buttons are disabled, and verifies icon-only button has accessible name. Run after script exists; expected failure until story/component exists.

**Step 2: Implement native button**

Define props for native button attributes plus:

```ts
variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
size?: 'sm' | 'md' | 'lg';
loading?: boolean;
leading?: Snippet;
trailing?: Snippet;
children?: Snippet;
```

Render native `<button type="button">`; retain caller `type` and attribute forwarding. Compose neutral Tailwind classes with `cn`. Apply disabled styles when caller disabled or loading. When loading, set `aria-busy="true"`, render Lucide `LoaderCircle` with `animate-spin`, hide decorative icon from accessibility tree, and block activation through native disabled state. Require consumer `aria-label` for icon-only buttons; story demonstrates this contract.

**Step 3: Add CSF stories**

Story file uses `defineMeta` title `UI/Button`. Cover all variants, sizes, leading/trailing Lucide icons, loading, disabled, icon-only with `aria-label`, and stateful `Interaction` story with activation counter.

**Step 4: Verify**

Run: `bun run check && bun run lint`

Expected: exit 0.

**Step 5: Commit**

```bash
git add src/lib/components/ui/Button.svelte src/lib/components/ui/Button.stories.svelte src/lib/components/ui/index.ts scripts/test-components-browser.sh
git commit -m "feat: add commerce button"
```

### Task 4: Implement Checkbox and Switch with native state semantics

**Files:**

- Create: `src/lib/components/ui/Checkbox.svelte`
- Create: `src/lib/components/ui/Checkbox.stories.svelte`
- Create: `src/lib/components/ui/Switch.svelte`
- Create: `src/lib/components/ui/Switch.stories.svelte`
- Modify: `src/lib/components/ui/index.ts`
- Modify: `scripts/test-components-browser.sh`

**Step 1: Write failing browser scenarios**

Extend smoke script to open each interaction story and use semantic label locators. Assert Checkbox and Switch begin unchecked, change to checked after interaction, and disabled forms remain disabled. Expected failure before components/stories exist.

**Step 2: Implement Checkbox**

Use native `<input type="checkbox">` bound with Svelte `bind:checked`. Accept `label`, optional `description`, optional `error`, and native checkbox attributes. Generate stable local IDs for helper/error content. Set `aria-describedby` to hint/error IDs and `aria-invalid` when error exists. Hide native input visually without removing it from accessibility tree; use peer Tailwind styles for checked indicator, focus ring, disabled and error decoration.

**Step 3: Implement Switch**

Use native checkbox bound with `bind:checked`, visible track/thumb peer styling, `role="switch"`, and `aria-checked={checked}`. Reuse same label/description/error accessibility model as Checkbox. Do not create keyboard handling manually; native checkbox supplies it.

**Step 4: Add CSF stories**

Each story provides default, checked, disabled, description, error, long-label and stateful `Interaction` cases. Switch stories visibly expose correct checked state for smoke assertions.

**Step 5: Verify and commit**

Run: `bun run check && bun run lint`

```bash
git add src/lib/components/ui/{Checkbox,Switch}.svelte src/lib/components/ui/{Checkbox,Switch}.stories.svelte src/lib/components/ui/index.ts scripts/test-components-browser.sh
git commit -m "feat: add commerce toggles"
```

### Task 5: Implement Input and Textarea field controls

**Files:**

- Create: `src/lib/components/ui/Input.svelte`
- Create: `src/lib/components/ui/Input.stories.svelte`
- Create: `src/lib/components/ui/Textarea.svelte`
- Create: `src/lib/components/ui/Textarea.stories.svelte`
- Modify: `src/lib/components/ui/index.ts`
- Modify: `scripts/test-components-browser.sh`

**Step 1: Write failing browser scenarios**

Extend smoke script to fill labeled Input and Textarea fields, read back entered values, then verify disabled field controls are disabled. Run expected failure before controls/stories exist.

**Step 2: Implement Input**

Use native `<input>` with bindable `value`, native attribute forwarding, `label`, `description`, `error`, optional `leading` and `trailing` snippets, and `inputClass` override only if component styling needs escape hatch. Ensure adornment containers use `aria-hidden="true"`; do not duplicate meaning from input label. Associate description/error IDs via `aria-describedby`, set `aria-invalid` for error, and retain focus/disabled/error styling.

**Step 3: Implement Textarea**

Use native `<textarea>` with same label/description/error model, bindable `value`, forwarded native attributes, and neutral form styling. Keep resize vertical and do not invent character-count behavior.

**Step 4: Add CSF stories**

Input stories cover basic, email, icon adornments using Lucide `Search`/`Mail`, disabled, error, hint, and stateful interaction. Textarea stories cover basic, rows, disabled, error, hint, and stateful interaction.

**Step 5: Verify and commit**

Run: `bun run check && bun run lint`

```bash
git add src/lib/components/ui/{Input,Textarea}.svelte src/lib/components/ui/{Input,Textarea}.stories.svelte src/lib/components/ui/index.ts scripts/test-components-browser.sh
git commit -m "feat: add commerce fields"
```

### Task 6: Add local Storybook agent-browser smoke runner

**Files:**

- Create: `scripts/test-components-browser.sh`
- Modify: `.gitignore` only if runner writes tracked artifacts
- Modify: `package.json` if script absent from Task 1

**Step 1: Implement runner safety and lifecycle**

Use `#!/usr/bin/env bash` and `set -euo pipefail`. Start Storybook through `bun run storybook -- --host 127.0.0.1`, redirect output to temp file, store PID, and trap `EXIT INT TERM` to close `agent-browser --session commerce-ui` and kill/wait Storybook. Poll `http://127.0.0.1:6006` with `curl --fail` up to bounded timeout; emit log and fail if unavailable.

**Step 2: Implement local-only browser assertions**

Use one named session `commerce-ui`; each story navigation targets exact local `iframe.html?id=ui-...` URLs. Use `agent-browser find role`, `find label`, `is enabled`, `is checked`, `get value`, and visible state text. Never navigate beyond `127.0.0.1:6006`, persist browser state, use credentials, or call cloud providers.

Test: Button activation/loading/disabled/icon label; Checkbox toggling/disabled; Switch toggling/disabled; Input and Textarea entry/disabled. Capture screenshot only on failure to a temporary path; do not commit artifacts.

**Step 3: Run full verification**

Run:

```bash
bun run test
bun run test:browser
bun run build-storybook
```

Expected: each exits 0. Manually inspect at `http://127.0.0.1:6006` while Storybook runs.

**Step 4: Commit**

```bash
git add scripts/test-components-browser.sh .gitignore package.json
git commit -m "test: add local component browser smoke coverage"
```

### Task 7: Final hook and repository verification

**Files:**

- Verify: all changed files

**Step 1: Test pre-commit hook**

Create a harmless staged formatting change, run `.husky/pre-commit`, then revert test-only change. Expected: lint-staged and fast test sequence exit 0.

**Step 2: Validate clean repository**

Run:

```bash
bun run test
bun run test:browser
bun run build-storybook
git status --short
```

Expected: all commands pass and no uncommitted production files remain.

**Step 3: Review commits**

Run: `git log --oneline --max-count=6`

Expected: atomic commits for guardrails, UI scaffold, Button, toggles, fields, and browser smoke coverage.
