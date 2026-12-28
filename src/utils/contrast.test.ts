import * as fs from 'fs';
import * as path from 'path';

const components = path.resolve(__dirname, '../components');
const files = fs.readdirSync(components, { recursive: true, encoding: 'utf8' })
  .filter((name) => name.endsWith('.css'));

test('success green uses black for paired foregrounds', () => {
  const violations: string[] = [];
  for (const name of files) {
    const css = fs.readFileSync(path.join(components, name), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    for (const rule of css.split('}')) {
      if (!rule.includes('var(--mondrian-success)')) continue;
      // Accent bars and swatches have no foreground of their own.
      const foreground = /(?:^|[\s;{])(--[\w-]*on-(?:plane|active)|color)\s*:\s*([^;]+)/g;
      for (const [, property, value] of rule.matchAll(foreground)) {
        if (value.trim() !== 'var(--mondrian-black)') {
          violations.push(`${name}: ${property}: ${value.trim()}`);
        }
      }
    }
  }
  expect(violations).toEqual([]);
});

const [normal, forced] = fs.readFileSync(path.join(components, 'Toolbar/Toolbar.css'), 'utf8')
  .split('@media (forced-colors: active)');

test('Toolbar keeps disabled pressed toggles distinct from disabled off toggles', () => {
  for (const css of [normal, forced]) {
    const pressed = css.indexOf(".mondrian-toolbar-item[data-state='on']");
    expect(pressed).toBeGreaterThan(css.indexOf('.mondrian-toolbar-item:disabled'));
    expect(pressed).toBeGreaterThan(css.indexOf(".mondrian-toolbar-item[aria-disabled='true']"));
  }
  const cue = normal.split("[data-state='on']:is(:disabled, [aria-disabled='true']) {")[1]?.split('}')[0];
  expect(cue).toContain('text-decoration: underline');
  expect(cue).toContain('inset 0 0 0 3px currentColor');
});

test('Toolbar gives ARIA-disabled items a distinct forced-colors focus ring', () => {
  const focus = forced.split(".mondrian-toolbar-item[aria-disabled='true']:focus-visible {")[1]?.split('}')[0];
  expect(focus).toMatch(/outline: [^;]+ solid /);
});

test('Toolbar reserves GrayText for forced colors', () => {
  expect(normal).not.toContain('GrayText');
  expect(forced).toContain('color: GrayText');
});

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrastRatio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('success Badge uses a contrasting pair in both modes and keeps a forced-colors cue', () => {
  const css = fs.readFileSync(path.join(components, 'Badge/Badge.css'), 'utf8');
  const [base, forced] = css.split('@media (forced-colors: active)');
  const success = base.split('.mondrian-badge-green {')[1]?.split('}')[0] ?? '';
  expect(success).toContain('background-color: var(--mondrian-success)');
  expect(success).toContain('color: var(--mondrian-black)');
  expect(forced).toMatch(/\.mondrian-badge-green[^{]*\{[^}]*border-left:[^;]*Highlight/);
  const tokens = fs.readFileSync(path.resolve(__dirname, '../themes/tokens.css'), 'utf8');
  const green = tokens.match(/--mondrian-success:\s*(#[0-9a-f]{6})/i)?.[1] ?? '';
  expect(contrastRatio(green, '#000000')).toBeGreaterThanOrEqual(4.5);
});

test('structural gray tokens pass WCAG AA in light and dark modes', () => {
  const tokens = fs.readFileSync(
    path.resolve(__dirname, '../themes/tokens.css'),
    'utf8'
  );
  const block = (selector: string) =>
    tokens.split(`${selector} {`)[1]?.split('}')[0] ?? '';
  const value = (css: string, name: string) =>
    css.match(new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`))?.[1] ?? '';

  const light = block("[data-theme='light']");
  const dark = block("[data-theme='dark']");

  expect(contrastRatio(value(light, '--mondrian-text-muted'), '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(value(light, '--mondrian-text-muted'), value(light, '--mondrian-surface-muted'))).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(value(light, '--mondrian-border-subtle'), '#FFFFFF')).toBeGreaterThanOrEqual(3);
  expect(contrastRatio(value(light, '--mondrian-border-subtle'), value(light, '--mondrian-surface-muted'))).toBeGreaterThanOrEqual(3);

  expect(contrastRatio(value(dark, '--mondrian-text-muted'), '#000000')).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(value(dark, '--mondrian-text-muted'), value(dark, '--mondrian-surface-muted'))).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(value(dark, '--mondrian-border-subtle'), '#000000')).toBeGreaterThanOrEqual(3);
  expect(contrastRatio(value(dark, '--mondrian-border-subtle'), value(dark, '--mondrian-surface-muted'))).toBeGreaterThanOrEqual(3);
});
