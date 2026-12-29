import * as fs from 'fs';
import * as path from 'path';

const css = (name: string) =>
  fs
    .readFileSync(
      path.join(__dirname, '../components', name, `${name}.css`),
      'utf8'
    )
    .replace(/\/\*[\s\S]*?\*\//g, '');

test('adjacent dialog header and footer share one divider', () => {
  expect(css('Dialog')).toMatch(
    /\.mondrian-dialog-header \+ \.mondrian-dialog-footer\s*\{[^}]*border-top: 0;/
  );
});

test('Toast actions invert the current theme on hover', () => {
  const toast = css('Toast');
  expect(toast).toMatch(
    /\.mondrian-toast-action\s*\{[^}]*background-color: var\(--mondrian-background\);\s*color: var\(--mondrian-text\)/
  );
  expect(toast).toMatch(
    /\.mondrian-toast-action:hover,\s*\.mondrian-toast-close:hover\s*\{\s*background-color: var\(--mondrian-text\);\s*color: var\(--mondrian-background\)/
  );
});

test('Toast countdown remains visible in forced colors', () => {
  const forced = css('Toast').split('@media (forced-colors: active)')[1];
  expect(forced).toMatch(
    /\.mondrian-toast-progress\s*\{[^}]*background-color: CanvasText;[^}]*forced-color-adjust: none/
  );
});

test.each([
  'Box',
  'Card',
  'Kbd',
  'Resizable',
  'Sidebar',
  'Select',
  'DropdownMenu',
  'NavigationMenu',
  'Dialog',
  'Popover',
  'HoverCard',
  'Tooltip',
  'Toast',
])('%s has no static elevation', (name) => {
  const rules = css(name).matchAll(/([^{}]+)\{([^{}]+)\}/g);
  for (const [, selectors, body] of rules) {
    if (selectors.split(',').every((s) => /:hover|:focus-visible/.test(s)))
      continue;
    for (const [, shadow] of body.matchAll(/box-shadow\s*:\s*([^;]+)/g)) {
      for (const layer of shadow.split(',')) {
        expect(layer.trim()).toMatch(/^(none$|(?:inset\s+)?0\s+0\s+0\s+)/);
      }
    }
  }
});

test('pagination trims inline padding without shrinking the button hit target', () => {
  expect(css('Pagination')).toMatch(
    /\.mondrian-button\s*\{[^}]*padding-inline: var\(--mondrian-spacing-medium\)/
  );
  expect(css('Button')).toContain('min-width: 44px');
});

test('Card footer actions can wrap with a spacing token between them', () => {
  const footer = css('Card').split('.mondrian-card-footer {')[1].split('}')[0];
  expect(footer).toContain('flex-wrap: wrap');
  expect(footer).toContain('gap: var(--mondrian-spacing-medium)');
});

test('flat interaction is opt-in and protects disabled and selected controls', () => {
  const tokens = fs.readFileSync(path.join(__dirname, '../themes/tokens.css'), 'utf8');
  const scope = "[data-mondrian-interaction='flat']";
  expect(tokens).toContain(`${scope} {\n  --mondrian-shadow-offset: 0px;`);
  const rules = tokens.split(scope).slice(2);
  expect(rules.join('')).toMatch(/:hover[^{]*\{\s*box-shadow: inset/);
  expect(rules.join('')).toMatch(/:active[^{]*\{\s*box-shadow: inset/);
  expect(tokens).toMatch(/forced-colors: active[^}]*underline double/);
  for (const rule of rules) {
    const [selector, body] = rule.split('}')[0].split('{');
    expect(selector).toContain(":not(:disabled, [aria-disabled='true'])");
    expect(selector).toContain(":not([data-state='active'])");
    if (selector.includes('):hover')) expect(selector).toContain(":not([aria-pressed='true']):not(:active)");
    expect(body).not.toMatch(/outline:|box-shadow: none/);
  }
});
