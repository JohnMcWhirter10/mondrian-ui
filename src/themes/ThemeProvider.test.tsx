import { readFileSync } from 'fs';
import { join } from 'path';
import { ContrastingSection } from '../components/Accordion/Accordion.stories';
import { useTheme } from './ThemeContext';
import { render, act } from '@testing-library/react';
import { mockMatchMedia } from '../test-utils';
import { ThemeProvider } from './ThemeProvider';

const modeOnRoot = () => document.documentElement.getAttribute('data-theme');
// Jest stubs stylesheet imports. Load the shipped rules for cascade checks.
const sheet = document.createElement('style');
beforeAll(() => {
  sheet.textContent = readFileSync(join(__dirname, 'tokens.css'), 'utf8');
  document.head.appendChild(sheet);
});
afterAll(() => sheet.remove());

const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name);

describe('ThemeProvider mode', () => {
  test('provides base tokens without React and restores the host mode on unmount', () => {
    expect(cssVar('--mondrian-grid-width')).toBe('1px');
    expect(cssVar('--mondrian-grid-width-heavy')).toBe('3px');
    expect(cssVar('--mondrian-grid-width-accent')).toBe('2px');
    expect(cssVar('--mondrian-shadow-offset')).toBe('2px');
    expect(cssVar('--mondrian-surface-muted')).toBe('#F5F5F5');
    expect(cssVar('--mondrian-border-subtle')).toBe('#888888');
    expect(cssVar('--mondrian-text-muted')).toBe('#595959');
    expect(cssVar('--mondrian-font-family')).toMatch(/^system-ui/);
    expect(cssVar('--mondrian-spacing-regular')).toBe('12px');
    expect(cssVar('--mondrian-spacing-x-large')).toBe('24px');
    expect(cssVar('--mondrian-spacing-xx-large')).toBe('32px');
    const canvas = Array.from(sheet.sheet!.cssRules).find(
      (rule): rule is CSSStyleRule =>
        rule instanceof CSSStyleRule &&
        document.documentElement.matches(rule.selectorText) &&
        !!rule.style.getPropertyValue('background-color')
    );
    expect(canvas?.style.getPropertyValue('background-color')).toBe(
      'var(--mondrian-background)'
    );
    expect(canvas?.style.color).toBe('var(--mondrian-text)');
    document.documentElement.dataset.theme = 'dark';
    const { unmount } = render(<ThemeProvider mode="light">x</ThemeProvider>);
    expect(modeOnRoot()).toBe('light');
    unmount();
    expect(modeOnRoot()).toBe('dark');
    delete document.documentElement.dataset.theme;
  });

  test('does not inject a stylesheet at runtime', () => {
    const count = document.head.querySelectorAll('style').length;
    render(<ThemeProvider>x</ThemeProvider>);
    expect(document.head.querySelectorAll('style')).toHaveLength(count);
  });

  test('uses a deterministic first render before following a dark OS', () => {
    mockMatchMedia(true);
    const modes: boolean[] = [];
    function Probe() {
      modes.push(useTheme().theme.isDarkMode);
      return null;
    }
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );
    expect(modes[0]).toBe(false);
    expect(modes[modes.length - 1]).toBe(true);
  });

  test('light mode ignores a dark OS preference', () => {
    mockMatchMedia(true);
    render(<ThemeProvider mode="light">x</ThemeProvider>);
    expect(modeOnRoot()).toBe('light');
    expect(cssVar('--mondrian-overlay')).toBe('var(--mondrian-background)');
    expect(cssVar('--mondrian-background')).toBe('var(--mondrian-white)');
    expect(cssVar('--mondrian-border')).toBe('var(--mondrian-text)');
  });

  test('dark mode ignores a light OS preference', () => {
    mockMatchMedia(false);
    render(<ThemeProvider mode="dark">x</ThemeProvider>);
    expect(modeOnRoot()).toBe('dark');
    expect(cssVar('--mondrian-overlay')).toBe('var(--mondrian-background)');
    expect(cssVar('--mondrian-background')).toBe('var(--mondrian-black)');
    expect(cssVar('--mondrian-border')).toBe('var(--mondrian-text)');
  });

  test.each([
    ['light', 'dark', 'var(--mondrian-black)'],
    ['dark', 'light', 'var(--mondrian-white)'],
  ] as const)(
    'scopes the overlay on a %s page with a %s subtree',
    (mode, scope, color) => {
      const { getByText } = render(
        <ThemeProvider mode={mode}>
          <div data-theme={scope}>Scoped</div>
        </ThemeProvider>
      );
      const styles = getComputedStyle(getByText('Scoped'));
      expect(styles.getPropertyValue('--mondrian-overlay')).toBe(
        'var(--mondrian-background)'
      );
      expect(styles.getPropertyValue('--mondrian-background')).toBe(color);
    }
  );

  test.each(['light', 'dark'] as const)('contrasting section isolates its tokens on a %s page', mode => {
    const saved = localStorage.getItem('mondrian-ui:dark-mode');
    const { getByRole, getByText } = render(
      <ThemeProvider mode={mode}><ContrastingSection.render /></ThemeProvider>
    );
    const section = getByRole('region', { name: 'Education' });
    const adjacent = getByText('Experience');
    expect(section).toHaveAttribute('data-theme', mode === 'light' ? 'dark' : 'light');
    // jsdom doesn't inherit custom properties. Check the actual scope and local overrides.
    expect(adjacent.closest('[data-theme]')).toBe(document.documentElement);
    for (const token of ['background', 'surface-muted', 'border', 'border-subtle', 'text', 'text-muted', 'focus']) {
      const name = `--mondrian-${token}`;
      expect(getComputedStyle(section).getPropertyValue(name)).not.toBe('');
      expect(getComputedStyle(adjacent).getPropertyValue(name)).toBe('');
    }
    expect(modeOnRoot()).toBe(mode);
    expect(localStorage.getItem('mondrian-ui:dark-mode')).toBe(saved);
  });

  test('system mode follows the OS preference', () => {
    mockMatchMedia(true);
    render(<ThemeProvider>x</ThemeProvider>);
    expect(modeOnRoot()).toBe('dark');
  });

  test('changing the mode prop switches at runtime', () => {
    mockMatchMedia(false);
    const { rerender } = render(<ThemeProvider mode="light">x</ThemeProvider>);
    expect(modeOnRoot()).toBe('light');
    act(() => {
      rerender(<ThemeProvider mode="dark">x</ThemeProvider>);
    });
    expect(modeOnRoot()).toBe('dark');
  });

  test('focus ring flips from blue to yellow in dark mode', () => {
    mockMatchMedia(false);
    const { rerender } = render(<ThemeProvider mode="light">x</ThemeProvider>);
    expect(cssVar('--mondrian-focus')).toBe('var(--mondrian-blue)');
    act(() => {
      rerender(<ThemeProvider mode="dark">x</ThemeProvider>);
    });
    expect(cssVar('--mondrian-focus')).toBe('var(--mondrian-yellow)');
  });
});
