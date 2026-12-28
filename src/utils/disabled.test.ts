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

test.each([
  'Combobox', 'Checkbox', 'Radio', 'Toggle', 'ToggleButton', 'ButtonGroup', 'ColorPicker',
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
