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
