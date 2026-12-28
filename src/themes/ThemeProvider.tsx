// themes/ThemeProvider.tsx
import React, { useEffect, useMemo, useState } from 'react';
import './tokens.css';
import { ThemeContext } from './ThemeContext';
import { MondrianTheme } from './Theme.types';
import { readStoredDarkMode } from './darkModeStorage';
import {
  MONDRIAN_RED,
  MONDRIAN_BLUE,
  MONDRIAN_YELLOW,
  MONDRIAN_BLACK,
  MONDRIAN_WHITE,
  MONDRIAN_SUCCESS,
} from '../utils/colorUtils';

/**
 * ThemeProvider for Mondrian UI
 *
 * Implements Piet Mondrian's neoplasticism style principles with
 * a focus on primary colors, black grid lines, and asymmetrical layout.
 *
 * Theme Naming System:
 * Mondrian UI uses semantic theme names for all components:
 * - 'blue' - Primary color theme (for primary actions)
 * - 'neutral' - Uses background/text colors (for secondary actions)
 * - 'red' - Error/warning theme (for destructive actions)
 * - 'green' - Success theme (for confirmations)
 * - 'yellow' - Accent theme (for highlights)
 */
export interface ThemeProviderProps {
  children: React.ReactNode;
  /**
   * Color mode.
   * - 'system' follows the OS preference and updates when it changes.
   * - 'light' and 'dark' are fixed and ignore the OS preference.
   * Changing this prop switches the mode at runtime.
   * @default "system"
   */
  mode?: 'light' | 'dark' | 'system';
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  mode = 'system',
}) => {
  // Match the server during hydration. Only resolve browser preferences after mount.
  const [resolved, setDarkMode] = useState<boolean | null>(null);
  const isDarkMode = resolved ?? mode === 'dark';

  useEffect(() => {
    if (mode !== 'system') {
      setDarkMode(mode === 'dark');
      return;
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setDarkMode(readStoredDarkMode() ?? media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [mode]);

  useEffect(() => {
    if (resolved === null) return;
    const root = document.documentElement;
    const previous = root.dataset.theme;
    root.dataset.theme = resolved ? 'dark' : 'light';
    return () => {
      if (previous === undefined) delete root.dataset.theme;
      else root.dataset.theme = previous;
    };
  }, [resolved]);

  const theme = useMemo<MondrianTheme>(
    () => ({
      colors: {
        // Mondrian primary colors
        red: MONDRIAN_RED,
        blue: MONDRIAN_BLUE,
        yellow: MONDRIAN_YELLOW,

        // Structural colors
        black: MONDRIAN_BLACK,
        white: MONDRIAN_WHITE,

        // Functional colors
        background: isDarkMode ? MONDRIAN_BLACK : MONDRIAN_WHITE,
        text: isDarkMode ? MONDRIAN_WHITE : MONDRIAN_BLACK,
        border: isDarkMode ? MONDRIAN_WHITE : MONDRIAN_BLACK,
        shadow: isDarkMode ? MONDRIAN_WHITE : MONDRIAN_BLACK,
        overlay: isDarkMode ? MONDRIAN_BLACK : MONDRIAN_WHITE,

        // Semantic colors
        error: MONDRIAN_RED,
        success: MONDRIAN_SUCCESS,
      },

      grid: {
        lineWidth: '1px',
        lineWidthHeavy: '3px',
        lineWidthAccent: '2px',
      },

      typography: {
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontSize: {
          tiny: '0.75rem',
          small: '0.875rem',
          medium: '1rem',
          large: '1.125rem',
          xLarge: '1.25rem',
        },
      },

      spacing: {
        small: '4px',
        medium: '8px',
        regular: '12px',
        large: '16px',
        xLarge: '24px',
        xxLarge: '32px',
      },

      isDarkMode,
    }),
    [isDarkMode]
  );

  return (
    <ThemeContext.Provider value={{ theme, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};
