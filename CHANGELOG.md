# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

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
