# Mondrian UI

Mondrian UI is a React and TypeScript component library built from flat rectangular planes and orthogonal rules. It uses native elements and Radix primitives for semantics, keyboard interaction and focus management.

This is the canonical contributor guide. Read it and one related component before editing.

## Start here

Use Node 24 (`.nvmrc`) and `npm ci` for development. Run `node tests/check-theme.mjs` with Chrome (set `CHROME_BIN` if the executable is not `google-chrome`). Run `npm run storybook` on port 6006. Before review:

```sh
npm run typecheck
npm run lint
npm run lint:mondrian:ci
npm test -- --coverage
npm run build
npm run build-storybook
```

- `src/components/` contains components and the public barrel. `src/index.ts` re-exports it.
- `src/themes/` owns ThemeProvider, mode storage and tokens. `src/styles/` holds shared scroll rules.
- `src/test-utils/` provides render helpers and contracts. `src/utils/` contains color helpers, CSS lint and cross-component tests. `src/@types/` and `src/types/` contain test declarations.
- `src/samples/` composes real forms. `src/docs/` has usage notes. `.storybook/` sets shared decorators and mode controls.
- `.github/` runs CI. `.cursor/` points here, as does `CLAUDE.md`.

## Add a component

1. Copy the structure of `Button` for a simple control or `Select` for a compound Radix control. Prefer native HTML or installed Radix primitives; review dependencies and lockfile changes first.
2. In `src/components/Name/` create `Name.tsx`, `Name.types.ts`, `Name.css`, `Name.stories.tsx`, `Name.test.tsx` and `index.ts`. Export values and types locally and from `src/components/index.ts`. Import the CSS in the implementation.
3. Add a short folder README or a header in the implementation or CSS. Explain when to use it, the alternative, important props, implementation and traps. Include an example; the Default story is the runnable reference.
4. Write a failing test first. Check roles, labels, refs, keyboard, disabled and controlled behavior where applicable. Reuse the contracts. Add a shared guard for a shared rule. CI runs `src/utils/completeness.test.ts` through Jest. Keep all four global coverage measures at least 80%.
5. Set `tags: ['autodocs']` and export `Default`, `Themes` if themed, and `Dark` with `globals: { mode: 'dark' }`. Reuse the default render, not a nested provider. Check light, dark and forced colors in the browser, including 320px, keyboard focus and open portals. `npm run typecheck` includes stories locally and in CI.

## Rules that affect behavior

- Keep edges square, frames flush, and lines horizontal or vertical. Use `--mondrian-grid-width` (`1px`), `--mondrian-grid-width-accent` (`2px`), and `--mondrian-grid-width-heavy` (`3px`); reserve heavy rules and primary fills for intentional emphasis. Use the theme spacing (`4/8/12/16/24/32px`) and native `system-ui` typography scales.
- Use red `#D42029`, blue `#0D47A1`, yellow `#FFDE03`, black `#000000`, white `#FFFFFF`. Green `#3CB371` means success only; use black text on green. Structural De Stijl grays (`#F5F5F5`/`#171717`, `#888888`/`#777777`, `#595959`/`#B3B3B3`) are allowed as literals only in `src/themes/tokens.css` and consumed via `--mondrian-surface-muted`, `--mondrian-border-subtle`, and `--mondrian-text-muted` (all WCAG AA verified). Keep body/muted copy on neutral tokens—never raw primary/success text on neutral surfaces. No shading, gradients, blur or fades.
- Use `mondrian-name` and `mondrian-name-variant` classes and `--mondrian-*` variables. Update the theme type and provider together, including scoped light and dark overrides. Body portals inherit the document theme, not a trigger's local wrapper.
- Omit `className` and `style` from public props, including inherited props. Keep internal layout styles under component control. Use `theme` (normally blue), `size` and only where pressed or dragged planes change, `activeTheme` (red). See `themeDefaults.test.ts` for exceptions such as destructive dialogs and neutral layout.
- Keep inputs atomic. Compose a separate `Label` with `htmlFor`; preserve caller IDs and require one for public relationships. Use `React.useId()` only for private ARIA links. Never rely on color alone. Keep visible `:focus-visible` outlines and support `@media (forced-colors: active)`. Disabled controls use the `InputOTP` double rule, not dashes or reduced opacity.
- Keep state changes immediate unless matching an existing interaction. No static elevation. Hard `var(--mondrian-shadow-offset)` (`2px 2px 0`) shadows are allowed on hover or equivalent keyboard focus, pressing into the shadow. Do not move text fields under the caret. Use only `--mondrian-motion-state`, `--mondrian-motion-reveal` and `--mondrian-motion-loop` for feedback, reveals and loading; respect reduced motion.

## Leave these boundaries intact

- `VisuallyHidden` relies on Radix, not custom hiding CSS. `icons/` shares `icon.types.ts`, `Icons.stories.tsx` and `icons.test.tsx`; SVG geometry needs no stylesheet. `DarkModeToggle.css` owns the label gap even though Toggle supplies the switch.
- `Grid` arranges content; `Table` conveys data relationships. Lined grids suppress gaps so rules meet. Do not replace table semantics with visual layout.
- `ContextMenu` shares menu CSS, not a generic behavior factory. `Combobox` keeps focus on its input; options use a listbox, not a menu. Let Radix manage dialog focus and dismissal.
