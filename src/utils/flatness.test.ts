import * as fs from 'fs';
import * as path from 'path';

const css = (name: string) =>
  fs
    .readFileSync(
      path.join(__dirname, '../components', name, `${name}.css`),
      'utf8'
    )
    .replace(/\/\*[\s\S]*?\*\//g, '');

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
