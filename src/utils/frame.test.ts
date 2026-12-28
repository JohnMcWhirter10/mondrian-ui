import * as fs from 'fs';
import * as path from 'path';

/**
 * Bars and panels share one frame: a thin line on all four sides with a heavy
 * bottom rule. Open compositions (Accordion, Collapsible, Empty, Table) are
 * deliberate and not listed here.
 */
const componentsDir = path.resolve(__dirname, '../components');

const framed: Array<[string, string]> = [
  ['Combobox', '.mondrian-combobox'],
  ['Tabs', '.mondrian-tabs-list'],
  ['Toolbar', '.mondrian-toolbar'],
  ['Menubar', '.mondrian-menubar'],
  ['NavigationMenu', '.mondrian-navigation-menu-list'],
  ['Slider', '.mondrian-slider-track'],
  ['ColorPicker', '.mondrian-color-picker'],
];

const ruleBody = (css: string, selector: string) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  return match ? match[1] : '';
};

describe('shared frame', () => {
  test.each(framed)('%s is framed on all four sides', (name, selector) => {
    const css = fs.readFileSync(
      path.join(componentsDir, name, `${name}.css`),
      'utf8'
    );
    const body = ruleBody(css, selector);
    expect(body).toMatch(
      /border:\s*var\(--mondrian-grid-width\)\s+solid\s+var\(--mondrian-border\)/
    );
    expect(body).toMatch(
      /border-bottom(-width)?:\s*var\(--mondrian-grid-width-heavy\)/
    );
  });
});

test.each(['Button', 'Input', 'Textarea', 'Select', 'InputGroup', 'PasswordInput'])(
  '%s keeps the field clear of decorative bars and disabled padding overrides',
  name => {
    const css = fs.readFileSync(path.join(componentsDir, name, `${name}.css`), 'utf8');
    expect(css).not.toMatch(/\.mondrian-button::before|linear-gradient|--field-swatch/);
    expect(css).not.toMatch(/disabled[^{]*\{[^}]*padding[^:]*:\s*calc\(/);
    expect(css).toContain('inset 0 0 0 2px var(--mondrian-border)');
  }
);

test('disabled InputOTP divides space equally inside the double rule', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'InputOTP/InputOTP.css'), 'utf8');
  const cell = '.mondrian-input-otp:has(:disabled) .mondrian-input-otp-cell';
  expect(ruleBody(css, cell)).toContain('flex: 1 1 0;');
  expect(ruleBody(css, '.mondrian-input-otp-cell')).toContain('min-width: 0;');
  expect(css).toContain('--otp-cell: 42px;');
  expect(ruleBody(css, `${cell}:first-child`)).toContain('padding-left: 2px;');
  expect(ruleBody(css, `${cell}:last-child`)).toContain('padding-right: 2px;');
});

test('Select keeps the bottom rule clear below the arrow', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Select/Select.css'), 'utf8');
  expect(ruleBody(css, '.mondrian-select-trigger::after')).not.toMatch(/content\s*:/);
});

test('Combobox options have a 44px hit target', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Combobox/Combobox.css'), 'utf8');
  expect(ruleBody(css, ".mondrian-combobox [role='option']")).toMatch(/min-height:\s*44px/);
});

describe('split pane contrast', () => {
  const css = fs.readFileSync(
    path.join(componentsDir, 'Resizable/Resizable.css'),
    'utf8'
  );
  test('dragged grip marks follow the forced highlight foreground', () => {
    const forced = css.split('@media (forced-colors: active)')[1];
    const grip = '.mondrian-resizable-grip';
    expect(ruleBody(forced, `.mondrian-resizable-handle[data-dragging] ${grip}`))
      .toContain('color: HighlightText');
    expect(ruleBody(css, `${grip}::after`)).toContain('background-color: currentColor');
  });

  test.each(['.mondrian-resizable.', '.mondrian-resizable-active-'])(
    '%s uses black grip marks on success and the border token for neutral',
    (prefix) => {
      expect(ruleBody(css, `${prefix}green`)).toContain('var(--mondrian-black)');
      expect(ruleBody(css, `${prefix}neutral`)).toContain('var(--mondrian-border)');
    }
  );
});

test('Sidebar focus stays inside the scrolling frame', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Sidebar/Sidebar.css'), 'utf8');
  const focus = ruleBody(
    css.replace(/,\s*/g, ','),
    '.mondrian-sidebar-item:focus-visible,.mondrian-sidebar-toggle:focus-visible'
  );
  expect(focus).toContain('outline-offset: calc(-1 * var(--mondrian-focus-width))');
});

test('fan-out rows compensate for the disabled frame only once', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Sidebar/Sidebar.css'), 'utf8');
  const icon = '.mondrian-sidebar-item:disabled .mondrian-sidebar-item-icon';
  expect(ruleBody(css, `.mondrian-sidebar-sub-panel ${icon}`)).toContain('padding-left: 0');
});

test('Sidebar keeps disabled double rules and fan-out borders in forced colors', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Sidebar/Sidebar.css'), 'utf8');
  const forced = css.split('@media (forced-colors: active)')[1];
  const disabled = ruleBody(forced, '.mondrian-sidebar-item:disabled');
  expect(disabled).toContain('border-color: GrayText');
  expect(disabled).toContain('outline: 1px solid GrayText');
  expect(ruleBody(forced, '.mondrian-sidebar-sub-panel')).toContain('border-color: CanvasText');
});

describe('no gradients', () => {
  test.each(['Slider', 'ColorPicker'])('%s CSS has no gradients', (name) => {
    const css = fs.readFileSync(
      path.join(componentsDir, name, `${name}.css`),
      'utf8'
    );
    expect(css).not.toMatch(/gradient\(/);
  });
});

test('component shadows never project to the left', () => {
  const files = fs.readdirSync(componentsDir, { recursive: true, encoding: 'utf8' });
  const violations = files.filter((name) => {
    if (!name.endsWith('.css')) return false;
    const css = fs.readFileSync(path.join(componentsDir, name), 'utf8');
    const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');
    return /box-shadow\s*:(?:[^;}]*,)?\s*(?:inset\s+)?-[\d.]+px/.test(rules);
  });
  expect(violations).toEqual([]);
});

test.each(['Collapsible', 'Tabs'])('%s hover shadow falls down and right', (name) => {
  const css = fs.readFileSync(path.join(componentsDir, name, `${name}.css`), 'utf8');
  expect(css).toMatch(/:hover[^{]*\{[^}]*box-shadow:\s*var\(--mondrian-shadow-offset\)\s+var\(--mondrian-shadow-offset\)\s+0 var\(--mondrian-shadow\)/);
});
