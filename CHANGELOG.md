# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] - Unreleased

First tagged version. Prepared for release; not yet published.

### Added

- Components: Button, Input, Textarea, DateField, TimeField, Checkbox, Toggle,
  RadioGroup, Select, Combobox, Label, Box, Card, Alert, Badge, Accordion, Collapsible,
  Dialog, DropdownMenu, Tooltip, ScrollArea, Separator, AspectRatio, Avatar,
  Skeleton, Kbd, Heading, Text, Loader, Progress, Empty, Grid, Breadcrumb, Table.
- `ThemeProvider` with `mode` (`light`, `dark`, `system`) and `useTheme`.
- Icons: Check, Cross, Menu, Plus, Dash, Square, SquareAlert, and four arrows.
- `VisuallyHidden`, `Form`, and `DarkModeToggle` (the choice is saved, and `ThemeProvider` in `system` mode restores it).
- `DialogHeaderProps` and `DialogFooterProps` types.
- Tabs and Pagination (`pages` and `compact` variants, `default` and `sm` sizes).
- `package.json` `exports`, including `mondrian-ui/style.css`.
- GitHub Actions workflow: lint, Mondrian lint, tests, build.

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

- Login and ContactForm submit through `type="submit"`.
- Dialog no longer leaks a global `.sr-only` class.
- `ToggleProps` no longer documents `label` and `labelPosition`, which never existed.

### Removed

- The unrunnable visual regression harness and its `test:visual` scripts.
- The unused `asChild` prop on `InputProps`.
