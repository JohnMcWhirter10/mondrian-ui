import * as fs from 'fs';
import * as path from 'path';

/* Controls keep a weighted base; navigation uses a uniform frame. */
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

test('Label leaves the rule and accent to the control', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Label/Label.css'), 'utf8');
  expect(ruleBody(css, '.mondrian-label')).not.toMatch(/border(-bottom)?\s*:/);
  expect(css).not.toMatch(/\.mondrian-label::(before|after)/);
});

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
    const heavy = /border-bottom(-width)?:\s*var\(--mondrian-grid-width-heavy\)/;
    if (['Combobox', 'Slider', 'ColorPicker'].includes(name)) {
      expect(body).toMatch(heavy);
    } else {
      expect(body).not.toMatch(heavy);
    }
  });
});

test.each(['Button', 'Input', 'Textarea', 'Select', 'InputGroup', 'PasswordInput'])(
  '%s keeps the field clear of decorative bars and disabled padding overrides',
  name => {
    const css = fs.readFileSync(path.join(componentsDir, name, `${name}.css`), 'utf8');
    expect(css).not.toMatch(/\.mondrian-button::before|linear-gradient|--field-swatch/);
    expect(css).not.toMatch(/disabled[^{]*\{[^}]*padding[^:]*:\s*calc\(/);
  }
);

test.each(['Textarea', 'Select', 'InputGroup', 'PasswordInput'])('%s keeps the inset disabled frame', name => {
  const css = fs.readFileSync(path.join(componentsDir, name, `${name}.css`), 'utf8');
  expect(css).toContain('inset 0 0 0 2px var(--mondrian-border)');
});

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

test.each([
  ['Tabs', ".mondrian-tabs-trigger[data-state='active']"],
  ['Sidebar', '.mondrian-sidebar-item[data-active]'],
  ['NavigationMenu', ".mondrian-navigation-menu-link[aria-current='page']"],
  ['Accordion', ".mondrian-accordion-trigger[data-state='open']"],
  ['Collapsible', ".mondrian-collapsible-trigger[data-state='open']"],
])('%s uses a theme edge instead of filling the active row', (name, selector) => {
  const css = fs.readFileSync(path.join(componentsDir, name, `${name}.css`), 'utf8');
  const active = ruleBody(css, selector);
  expect(active).toMatch(/(?:border-(?:left|bottom)-color:|box-shadow: inset [^;]+) var\(--plane\)/);
  expect(active).not.toContain('background-color: var(--plane)');
});

test('Tabs wrap so keyboard focus cannot land outside a scrollport', () => {
  const tabs = fs.readFileSync(path.join(componentsDir, 'Tabs/Tabs.css'), 'utf8');
  expect(ruleBody(tabs, '.mondrian-tabs-list')).toContain('flex-wrap: wrap');
  expect(ruleBody(tabs, '.mondrian-tabs-list')).toContain('gap: var(--mondrian-grid-width)');
});

test('Breadcrumb keeps the trail open and distinguishes real links from static labels', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Breadcrumb/Breadcrumb.css'), 'utf8');
  expect(ruleBody(css, '.mondrian-breadcrumb-link')).toContain('text-decoration: none');
  const link = ruleBody(css, '.mondrian-breadcrumb-link:any-link');
  expect(link).not.toMatch(/font-size:|font-variant-caps:|text-transform:/);
  expect(link).toContain('background-clip: padding-box');
  expect(link).toContain('border-block: var(--mondrian-spacing-regular) solid transparent');
  expect(ruleBody(css, '.mondrian-breadcrumb-link:any-link')).not.toContain('border:');
  expect(ruleBody(css, '.mondrian-breadcrumb-link:any-link:hover')).toContain('background-color: var(--mondrian-breadcrumb-hover)');
  expect(ruleBody(css, '.mondrian-breadcrumb-link:focus-visible')).toContain('outline:');
  expect(ruleBody(css, '.mondrian-breadcrumb-page')).toContain('font-weight: 700');
  expect(ruleBody(css, '.mondrian-breadcrumb-page')).not.toContain('border-inline-start:');
  const slash = '.mondrian-breadcrumb-separator:empty:not([hidden]) + .mondrian-breadcrumb-item::before';
  expect(ruleBody(css, slash)).toContain("content: '/' / ''");
});

test('Breadcrumb underlines only real links in forced colors', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Breadcrumb/Breadcrumb.css'), 'utf8');
  const [normal, forced = ''] = css.split('@media (forced-colors: active)');
  expect(normal).not.toContain('text-decoration: underline');
  const link = ruleBody(forced, '.mondrian-breadcrumb-link:any-link');
  expect(link).toContain('forced-color-adjust: none');
  expect(link).toContain('color: LinkText');
  expect(link).toContain('text-decoration: underline');
  expect(ruleBody(forced, '.mondrian-breadcrumb-link:any-link:hover')).toContain('color: HighlightText');
  expect(ruleBody(forced, '.mondrian-breadcrumb-link:focus-visible')).toContain('outline-color: CanvasText');
});

test('Breadcrumb links have a 44px target', () => {
  const crumbs = fs.readFileSync(path.join(componentsDir, 'Breadcrumb/Breadcrumb.css'), 'utf8');
  expect(ruleBody(crumbs, '.mondrian-breadcrumb-link')).toContain('min-width: 44px');
});

test('Resizable keeps a wide hit area on a slim splitter', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Resizable/Resizable.css'), 'utf8');
  expect(ruleBody(css, '.mondrian-resizable-handle')).toContain('flex: 0 0 var(--mondrian-grid-width-accent)');
  expect(ruleBody(css, '.mondrian-resizable-panel')).toContain('overflow-wrap: anywhere');
  for (const [orientation, dimension] of [['horizontal', 'width'], ['vertical', 'height']]) {
    const hit = `.mondrian-resizable-${orientation} > .mondrian-resizable-handle::before`;
    expect(ruleBody(css, hit)).toContain(`${dimension}: 44px`);
  }
});

test('Sidebar underlines the active label span without clipping it', () => {
  const css = fs.readFileSync(path.join(componentsDir, 'Sidebar/Sidebar.css'), 'utf8');
  expect(ruleBody(css, '.mondrian-sidebar-item[data-active]')).not.toContain('text-decoration: underline');
  const label = ruleBody(css, '.mondrian-sidebar-item[data-active] .mondrian-sidebar-item-label');
  expect(label).toContain('text-decoration: underline');
  expect(label).toContain('padding-bottom: 2px');
});

test.each([
  ['Input', '.mondrian-input::placeholder'],
  ['Textarea', '.mondrian-textarea::placeholder'],
  ['PasswordInput', '.mondrian-password-input-field::placeholder'],
  ['InputGroup', '.mondrian-input-group-input::placeholder,\n.mondrian-input-group .mondrian-input::placeholder'],
])('%s uses muted text for placeholders', (name, selector) => {
  const css = fs.readFileSync(path.join(componentsDir, name, `${name}.css`), 'utf8');
  expect(ruleBody(css, selector)).toContain('color: var(--mondrian-text-muted)');
});

test.each([
  ['Card', '.mondrian-card-header', 'border-bottom'],
  ['Card', '.mondrian-card-footer', 'border-top'],
  ['Dialog', '.mondrian-dialog-header', 'border-bottom'],
  ['Dialog', '.mondrian-dialog-footer', 'border-top'],
  ['DropdownMenu', '.mondrian-dropdown-separator', 'border-top'],
  ['Accordion', '.mondrian-accordion-item + .mondrian-accordion-item', 'border-top'],
])('%s %s uses a subtle internal divider', (name, selector, prop) => {
  const css = fs.readFileSync(path.join(componentsDir, name, `${name}.css`), 'utf8');
  expect(ruleBody(css, selector)).toContain(`${prop}: var(--mondrian-grid-width) solid var(--mondrian-border-subtle)`);
});
