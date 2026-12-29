# Mondrian UI

A React component library styled after Piet Mondrian's neoplasticism: primary colors, black grid lines, and rectangular planes. Built on Radix UI primitives for accessibility.

## Installation

```bash
npm install mondrian-ui react react-dom
```

`react` and `react-dom` (18+) are peer dependencies. The Radix UI packages the components use are regular dependencies of `mondrian-ui` and install with it.

## Quick Start

Import `mondrian-ui/style.css` once. It provides static tokens before hydration; ordinary components do not require a provider. Use `ThemeProvider` for `useTheme` and `DarkModeToggle`.

If another library owns color mode, have it set `data-theme="light"` or `data-theme="dark"` on `<html>` instead of mounting a second provider. This also covers portalled content. Without an explicit attribute, the tokens follow the OS. For a saved preference that differs from the OS, set the attribute before first paint (for example, from a server cookie); React reads local storage only after mount.

```jsx
import 'mondrian-ui/style.css';
import { ThemeProvider, Button, Input, Label, Checkbox } from 'mondrian-ui';

function App() {
  return (
    <ThemeProvider>
      <Label htmlFor="username">Username</Label>
      <Input id="username" placeholder="Enter your username" />

      <Checkbox id="remember" defaultChecked />
      <Label htmlFor="remember">Remember me</Label>

      <Button theme="blue">Sign in</Button>
    </ThemeProvider>
  );
}
```

Components never render their own labels. Put a `Label` beside the control and connect them with `htmlFor` and the control's `id`. Components do not generate ids.

## Components

Exported from `mondrian-ui`:

- **Actions:** `Button`, `ActionRow`, `ButtonGroup` parts, `ToggleButton`, `Toolbar` parts, `DarkModeToggle`
- **Forms:** `Form`, `Input`, `InputGroup` parts, `InputOTP`, `PasswordInput`, `Textarea`, `DateField`, `TimeField`, `Checkbox`, `Toggle`, `RadioGroup`, `RadioItem`, `Select` parts, `Combobox`, `Slider`, `ColorPicker`, `Label`
- **Overlays and menus:** `Dialog` parts (including `DialogHeader`, `DialogFooter`), `AlertDialog` parts, `Drawer` parts, `Popover` parts, `HoverCard` parts, `DropdownMenu` parts, `ContextMenu` parts, `Tooltip` parts
- **Navigation:** `Menubar` parts, `NavigationMenu` parts, `Tabs` parts, `Pagination`
- **Disclosure:** `Accordion` parts, `Collapsible` parts
- **Layout and surfaces:** `Box`, `Card` parts, `Grid`, `GridItem`, `Separator`, `AspectRatio`, `ScrollArea`, `Sidebar` parts, `Resizable` parts, `Empty` parts, `Table` parts
- **Feedback:** `Toast` parts, `Alert` parts, `Badge`, `Loader`, `Progress`, `Skeleton`
- **Content:** `Heading`, `Text`, `Link`, `Kbd`, `Avatar` parts, `Breadcrumb` parts
- **Accessibility:** `SkipLink`, `VisuallyHidden`
- **Icons:** `Square`, `SquareAlert`, `Plus`, `Dash`, `Check`, `Cross`, `Menu`, and the four `Mondrian*Arrow` icons

Each component's props are documented in Storybook (`npm run storybook`).

### Button

```jsx
<Button theme="blue" size="default">Blue</Button>
<Button theme="neutral" size="sm">Small neutral</Button>
<Button theme="red">Red</Button>

// Render your own element with asChild
<Button asChild>
  <a href="/dashboard">Dashboard</a>
</Button>
```

### Input, Textarea, and Label

```jsx
<Label htmlFor="email">Email</Label>
<Input id="email" type="email" placeholder="you@example.com" />

<Label htmlFor="message">Message</Label>
<Textarea id="message" rows={4} />
```

### Checkbox and RadioGroup

```jsx
<Checkbox id="terms" />
<Label htmlFor="terms">Accept terms</Label>

<Checkbox id="some" checked="indeterminate" />
<Label htmlFor="some">Some options</Label>

<RadioGroup defaultValue="a">
  <RadioItem id="a" value="a" />
  <Label htmlFor="a">Option A</Label>
  <RadioItem id="b" value="b" />
  <Label htmlFor="b">Option B</Label>
</RadioGroup>
```

### Theme names

| Theme     | Plane                      | Usage                         |
| --------- | -------------------------- | ----------------------------- |
| `blue`    | Primary blue               | Default, primary actions      |
| `neutral` | Background and text colors | Secondary actions, forms      |
| `red`     | Primary red                | Warnings, destructive actions |
| `green`   | Success green              | Confirmations, success states |
| `yellow`  | Primary yellow             | Highlights, attention         |

The default theme is blue for primary controls. `AlertDialog` uses red for destructive actions and neutral for cancellation. `Toast` uses yellow for attention and `DarkModeToggle` uses yellow to highlight the mode switch. Layout and text primitives (`Box`, `Grid`, `Separator`, `Skeleton`, `AspectRatio`, `Breadcrumb`, `Kbd`, and `Typography`) default to neutral.

### Grid and Table

Use `Grid` for layout and `Table` for tabular data. Grid items are unlined and unpadded by default. With `lines`, the grid draws a continuous mesh, ignores `gap`, and uses Table cell spacing and small type. The first item takes the theme color. This does not give the layout table semantics.

## Dark Mode

`ThemeProvider` takes a `mode` prop: `'system'` (default, follows the OS), `'light'`, or `'dark'`. Changing the prop switches modes at runtime.

```jsx
<ThemeProvider mode="dark">
  <App />
</ThemeProvider>
```

Use `useTheme()` inside the provider to read the current mode.

Render `<DarkModeToggle>Dark mode</DarkModeToggle>` inside `ThemeProvider` to switch modes and save the preference in local storage.

## Styling

Use `theme`, `size` and, where supported, `activeTheme` instead of `className` or `style`. See the [contributor guide](AGENTS.md) for the rules.

### Contrasting sections

With `mondrian-ui/style.css` loaded, put `data-theme="dark"` or `data-theme="light"`
on a section. The existing presets paint the section and scope background, muted
surface, border, subtle border, text, muted text and focus together. A fixed
preset needs no provider. To contrast with an existing provider, use its mode:

```tsx
const { theme } = useTheme();
return (
  <section data-theme={theme.isDarkMode ? 'light' : 'dark'}>
    <h2>Education</h2>
    <Accordion type="single" theme="neutral">{items}</Accordion>
  </section>
);
```

This changes CSS only, not the saved mode, React context or neighboring sections.
Portals mounted under `body` inherit the page palette, not the trigger's section.
See **Disclosure → Accordion → Contrasting Section** for keyboard and hover states.

For custom brand colors, check actual foreground/background pairs on both normal
and muted surfaces: at least 4.5:1 for normal and muted text, 3:1 for large text,
control boundaries and focus indicators. Check link underlines, hover, expanded
states and forced colors too. Two arbitrary colors cannot guarantee these ratios.

### Content Security Policy

For `style-src-elem`, generate a fresh unpredictable nonce per HTML response. Include `'nonce-<value>'` in that response's policy and pass the same value to `<ScrollArea nonce={nonce}>`. Radix uses it on the viewport stylesheet, not the root element.

Drawer scroll locking uses a separate stylesheet. In Next.js 16.2.12 with Turbopack, the host could supply the document nonce to `get-nonce` via `window.__webpack_nonce__` before opening the Drawer. This depends on the host and dependency versions; test it under your policy. Mondrian UI does not set a global nonce.

Nonces do not authorize `style` attributes. `style-src-attr 'none'` blocks server-rendered geometry on Grid, GridItem, Progress, ResizablePanel, Skeleton and ScrollArea, plus some Radix internals (including the hidden switch input). Sidebar submenu position and Toast progress duration are set on the client and worked in Chromium under that policy. Verify layout and interactions separately from stylesheet loading.

### Flat interactions

Wrap controls in `<section data-mondrian-interaction="flat">…</section>`.
This sets `--mondrian-shadow-offset: 0px` for descendants, removing token-based
hover projection and press movement. Button, DialogTrigger and inactive tabs
use an inset rule instead (a double underline in forced colors). Input and
Textarea already stay still. Focus rings, active tabs and disabled rules remain
independent. Portals outside the section do not inherit it. See **Forms → Button → Flat Interactions**.

## Linter Tool

A CSS linter checks the components against the Mondrian rules:

```bash
npm run lint:mondrian
npm run lint:mondrian:ci   # exits non-zero on violations
```

## License

MIT
