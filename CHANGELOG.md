# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.5.0] - 2027-01-01

### Added
- `AppShell` for responsive navigation, `ActionRow` for grouped actions, and `Link` and `SkipLink` for navigation.
- `Field` connects a control to its label, hint and error. `Timeline` and `TimelineItem` display events in caller-supplied order.
- `CardPrimaryAction` extends a title button’s hit area without taking over secondary links.
- Storybook examples for Blog, Authentication, Marketing, Editor and optional Contact scheduling.

### Fixed
- Breadcrumb separators wrap with the next item. Compact link highlights retain a 44px target; links remain underlined in forced-colors mode.
- Corrected Plus and Dash alignment and made the four directional arrows consistent at control sizes.
- Preserved Sidebar labels and icons on slotted links and corrected media sizing in AspectRatio.

### Changed
- `Breadcrumb.theme` now colors the link hover highlight rather than the resting trail.
- Disabled `Button`, `ButtonGroup` items and `Input` now use a muted surface and a single border in light and dark themes. Forced colors retain the inset rule. Pressed and selected controls keep their underline.
- Added responsive Grid layouts, editorial Typography, numbered navigation links, filter tabs, a success Badge and an opt-in flat interaction preset.
- **Label (#189, PR #195):** Removed the decorative rule beneath labels. `Label` still accepts `theme` for compatibility, but it no longer changes the label’s appearance.

## [0.4.0] - 2026-12-28

Milestone 7 modernizes the library with lighter grid lines, flush frames, balanced padding and muted grays. This release also improves keyboard navigation and form feedback.

### Changed
- **Theme tokens (#140, PR #146):** grid weights `2px/5px/3px` → `1px/3px/2px`, `--mondrian-shadow-offset: 2px` across all 17 shadow-bearing stylesheets, native `system-ui` stack, extended `12/24/32px` spacing, and three `tokens.css`-only structural gray pairs (`--mondrian-surface-muted`, `--mondrian-border-subtle`, `--mondrian-text-muted`).
- **Actions & Form controls (#141, PR #147):** removed protruding `Button` top bar and 7 field swatches, balanced padding, simplified disabled border-width math, restored `InputOTP` to `44px`.
- **Surfaces & Overlays (#142, PR #148):** flush `1px` frames with `3px` accent edges across `Card`, `Box`, `Alert`, `Dialog`, `AlertDialog`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, and `Toast`; fixed adjacent `AlertDialog` doubled divider and dark-mode `Toast` hover inversion.
- **Navigation, Menus, Disclosure & Data (#143, PR #149):** flush frames and accent-edge active indicators across `Tabs`, `Sidebar`, `NavigationMenu`, `Accordion`, `Collapsible`, `Breadcrumb`, `DropdownMenu`/`ContextMenu`/`Menubar`, `Table`, `Grid`, `Toolbar`, and `Resizable`; wrapped `Tabs` preserve `1px` grid seams at `240px`.
- **Content, Feedback & Utilities (#144, PR #150):** removed `Skeleton` gradients and `AspectRatio`/`Empty` projecting stubs, compact label-fitted `Badge` and `Kbd`, flush `Separator`, `Progress`, `Loader`, `Avatar`, `ScrollArea`, and `Typography`.
- **Wrap-up (#145, PR #151):** muted placeholders and card headers, softened internal dividers, and restored the active `Sidebar` label underline.

### Fixed
- **Accessibility audit (#23, PR #152):** restored keyboard access to `ContextMenu`, visible focus on `InputGroup` actions and the `Toast` viewport, and scrolling for long `AlertDialog` content. Fixed nested `Sidebar` focus handling and linked `Sidebar` and `Resizable` controls to their targets.
- Corrected mixed `Checkbox` indicators, `Radio` orientation, announced `Progress` values and `InputOTP` deletion and disabled submission. `Pagination` no longer submits a surrounding form. Sample forms now associate errors with invalid fields, and Storybook examples have corrected accessible names and labels.

## [0.3.0] - 2026-12-28

First public release of Mondrian UI for React 18 and 19. npm already reserved
`0.1.0` and `0.2.0` from unpublished 2024 uploads, so this release uses `0.3.0`.

### Added

- Actions and forms: Button, ButtonGroup, ToggleButton, Toolbar, Input, InputGroup,
  InputOTP, PasswordInput, Textarea, DateField, TimeField, Checkbox, Toggle,
  RadioGroup, RadioItem, Select, Combobox, Slider, ColorPicker and Label.
- Overlays and navigation: Dialog, AlertDialog, Drawer, Popover, HoverCard,
  DropdownMenu, ContextMenu, Menubar, NavigationMenu, Tooltip and Breadcrumb.
- Layout and content: Accordion, Collapsible, Box, Card, ScrollArea, Separator,
  AspectRatio, Avatar, Kbd, Heading, Text, Empty, Grid, GridItem, Sidebar,
  Resizable and Table.
- Feedback: Alert, Badge, Toast, Skeleton, Loader and Progress.
- Next.js App Router client boundaries in both package formats (#136), static
  theme tokens and hydration-safe preference loading (#137), and a per-response
  CSP nonce for the ScrollArea viewport stylesheet (#138). Nonces do not
  authorize inline layout attributes; see the [CSP notes](README.md#content-security-policy).
- `ThemeProvider` with `mode` (`light`, `dark`, `system`) and `useTheme`.
- Icons: Check, Cross, Menu, Plus, Dash, Square, SquareAlert, and four arrows.
- `VisuallyHidden`, `Form`, and `DarkModeToggle` (the choice is saved, and `ThemeProvider` in `system` mode restores it).
- `DialogHeaderProps` and `DialogFooterProps` types.
- Tabs and Pagination (`pages` and `compact` variants, `default` and `sm` sizes).
- `package.json` `exports`, including `mondrian-ui/style.css`.
- Node 24-compatible GitHub Actions with story-inclusive type checks, lint,
  Mondrian lint, tests and build (#135).

### Changed

- **Breaking:** Public component and icon types no longer accept `style` or
  `className`. Move layout styles to a parent element and use supported theme
  and size props. Skeleton uses `width` and `height` rather than merging styles.

- **Breaking:** `Grid` and `GridItem` no longer accept `style`. Use `columns`, `span` and `rowSpan` for layout.
- Lined grids ignore `gap` and use Table cell spacing and type, with a themed first item instead of a cap bar. Unlined grids remain the default.
- `Pagination`, `Slider`, `Tabs`, `InputGroup` and `PasswordInput` now default to blue. Pass an explicit `theme` to keep the previous color.

- Disabled and placeholder states no longer use opacity.
- `README.md` and `src/docs/Usage.md` match the public API.
- Every dependency is externalized from the build.
- The Mondrian linter no longer needs `chalk`, ignores comments, and accepts
  `--exit-with-error`.

### Fixed

- Ship an explicit `.mjs` entry and exclude test and sample declarations (#130).
- Preserve Accordion's single/multiple value types and remove the permissive JSX fallback (#131).
- Wrap horizontal toolbars and keep oversized groups reachable (#133). Storybook
  examples now fit narrow screens (#134).

- Login and ContactForm submit through `type="submit"`.
- Dialog no longer leaks a global `.sr-only` class.
- `ToggleProps` no longer documents `label` and `labelPosition`, which never existed.

### Removed

- The unrunnable visual regression harness and its `test:visual` scripts.
- The unused `asChild` prop on `InputProps`.
