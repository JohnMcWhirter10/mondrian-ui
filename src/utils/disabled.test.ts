import * as fs from 'fs';
import * as path from 'path';

const components = path.resolve(__dirname, '../components');
const readCss = (file: string) => fs.readFileSync(path.join(components, file), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '');

test('disabled controls never fade, use dashed borders or strike out text', () => {
  const violations: string[] = [];
  for (const file of fs.readdirSync(components, { recursive: true, encoding: 'utf8' })) {
    if (!file.endsWith('.css')) continue;
    const css = readCss(file);
    if (/\bdashed\b|disabled[^{]*\{[^}]*(?:opacity\s*:|line-through)/.test(css)) {
      violations.push(file);
    }
  }
  expect(violations).toEqual([]);
});

const rule = (css: string, selector: string) =>
  css.split('}').find(block => block.split('{')[0].trim().split(/,\s*/).includes(selector))?.split('{')[1] ?? '';

test.each([
  ['Button', '.mondrian-button:disabled'],
  ['Button', ".mondrian-button[aria-disabled='true']"],
  ['ButtonGroup', '.mondrian-button-group-item:disabled'],
  ['Input', '.mondrian-input:disabled'],
])('%s uses a single muted frame for %s except in forced colors', (name, selector) => {
  const [normal, forced] = readCss(`${name}/${name}.css`).split('@media (forced-colors: active)');
  const disabled = rule(normal, selector);
  expect(disabled).toContain('background-color: var(--mondrian-surface-muted)');
  expect(disabled).toContain('color: var(--mondrian-text-muted)');
  expect(disabled).toContain('border-color: var(--mondrian-border-subtle)');
  expect(disabled).not.toMatch(/inset|double|outline:|text-decoration:/);
  if (name === 'Button') expect(disabled).toContain('box-shadow: none');
  const fallback = rule(forced, selector);
  expect(fallback).toContain('border-color: GrayText');
  expect(fallback).toMatch(/outline: 1px solid (GrayText|currentColor)/);
  expect(fallback).toContain('outline-offset: -3px');
});

test('pressed aria-disabled Button keeps its underline and outer focus on the muted face', () => {
  const [normal, forced] = readCss('Button/Button.css').split('@media (forced-colors: active)');
  const selector = ".mondrian-button[aria-disabled='true']";
  const pressed = ".mondrian-button[aria-pressed='true']";
  expect(rule(normal, pressed)).toContain('text-decoration: underline');
  expect(normal.indexOf(selector + ' {')).toBeGreaterThan(normal.indexOf(pressed + ' {'));
  expect(rule(normal, selector)).toContain('background-color: var(--mondrian-surface-muted)');
  expect(rule(normal, selector)).toContain('box-shadow: none');
  expect(rule(normal, selector)).not.toMatch(/text-decoration|outline/);
  expect(rule(normal, '.mondrian-button:focus-visible')).toContain('outline-offset: var(--mondrian-focus-offset)');
  expect(rule(forced, `${selector}:focus-visible`)).not.toMatch(/text-decoration/);
  expect(rule(forced, `${selector}:focus-visible::after`)).toContain('inset: var(--mondrian-grid-width)');
});

test('forced colors keep keyboard focus outside the aria-disabled Button double rule', () => {
  const forced = readCss('Button/Button.css').split('@media (forced-colors: active)')[1];
  const selector = ".mondrian-button[aria-disabled='true']:focus-visible";
  expect(rule(forced, selector)).toContain('outline: var(--mondrian-focus-width) solid Highlight');
  expect(rule(forced, selector)).toContain('outline-offset: var(--mondrian-focus-offset)');
  expect(rule(forced, `${selector}::after`)).toContain('border: 1px solid GrayText');
});

test('disabled group items retain the selected underline', () => {
  const css = readCss('ButtonGroup/ButtonGroup.css');
  expect(rule(css, ".mondrian-button-group-item[data-state='on']")).toContain('text-decoration: underline');
  expect(css).not.toMatch(/:disabled[^{]*\{[^}]*text-decoration:\s*none/);
});

test.each(['date', 'time'])('disabled %s fields keep their inset frame', name => {
  const css = readCss('Input/Input.css');
  expect(rule(css, `.mondrian-${name}-field:disabled`)).toContain('inset 0 0 0 2px var(--mondrian-border)');
});

test.each([
  'Combobox', 'Checkbox', 'Radio', 'Toggle', 'ToggleButton', 'ColorPicker',
  'Slider', 'DropdownMenu', 'Select', 'Accordion', 'Collapsible', 'Menubar', 'Tabs',
])('%s has a disabled double rule and forced-colors fallback', (name) => {
  const [normal, forced] = readCss(`${name}/${name}.css`).split('@media (forced-colors: active)');
  expect(normal).toMatch(/disabled[^{]*\{[^}]*(?:3px double|outline-offset: -3px)/);
  expect(forced).toMatch(/disabled[^{]*\{[^}]*GrayText/);
});

test('disabled ToggleButton keeps its inner hairline clear of small labels', () => {
  const rule = readCss('ToggleButton/ToggleButton.css').split('.mondrian-toggle-button:disabled {')[1].split('}')[0];
  expect(rule).toContain('border-width: 1px');
  expect(rule).toContain('outline: 1px solid currentColor');
  expect(rule).toContain('outline-offset: -3px');
});

test('disabled slider uses a visible double border instead of a transparent edge', () => {
  const css = readCss('Slider/Slider.css');
  expect(css).toMatch(/disabled\] .mondrian-slider-track,[^{]+\{[^}]*border: 3px double/);
  expect(css).not.toContain('border-color: transparent');
});

test.each([
  ['Slider', 'slider-range'],
  ['Slider', 'slider-thumb::after'],
  ['Toggle', 'toggle-thumb::after'],
])('forced colors distinguish the disabled %s %s', (name, part) => {
  const forced = readCss(`${name}/${name}.css`).split('@media (forced-colors: active)')[1];
  expect(forced).toMatch(new RegExp(`disabled\\] \\.mondrian-${part}[^{]*\\{[^}]*background-color: GrayText`));
});

test('OTP keyboard focus uses the focus token and survives forced colors', () => {
  const [normal, forced] = readCss('InputOTP/InputOTP.css').split('@media (forced-colors: active)');
  expect(normal).toMatch(/cell:focus-visible\s*\{[^}]*var\(--mondrian-focus\)/);
  expect(forced).toMatch(/cell:focus-visible\s*\{[^}]*outline-color: Highlight/);
});

test('active tabs are marked without relying on color', () => {
  expect(readCss('Tabs/Tabs.css')).toMatch(/trigger\[data-state='active'\]\s*\{[^}]*text-decoration: underline/);
});
