/**
 * Mondrian Theme System
 *
 * Based on Piet Mondrian's neoplasticism with:
 * - Primary colors (red, blue, yellow)
 * - Structural colors (black, white)
 * - Rectangular forms
 * - Asymmetrical balance
 */

export interface MondrianTheme {
  // Color palette
  colors: {
    // Mondrian primary colors
    red: string;
    blue: string;
    yellow: string;

    // Structural colors
    black: string;
    white: string;

    // Functional colors
    background: string;
    text: string;
    border: string;
    shadow: string;
    overlay: string;

    // Semantic colors
    error: string;
    success: string;
  };

  // Grid system
  grid: {
    lineWidth: string;
    /** Heavier line used for horizontals and accent bars, as in the paintings. */
    lineWidthHeavy: string;
    lineWidthAccent: string;
  };

  // Typography
  typography: {
    fontFamily: string;
    fontSize: {
      tiny: string;
      small: string;
      medium: string;
      large: string;
      xLarge: string;
    };
  };

  // Spacing
  spacing: {
    small: string;
    medium: string;
    regular: string;
    large: string;
    xLarge: string;
    xxLarge: string;
  };

  // Mode
  isDarkMode: boolean;
}

/**
 * Standard theme options for all Mondrian UI components using semantic names
 * - 'blue' - Primary color theme (for primary actions)
 * - 'neutral' - Uses background/text colors (for secondary actions)
 * - 'red' - Error/warning theme (for destructive actions)
 * - 'green' - Success theme (for confirmations)
 * - 'yellow' - Accent theme (for highlights)
 */
/**
 * Plane themes: the three primary planes plus the noncolor plane.
 * Text on each plane meets WCAG AA contrast (white on red/blue, black on yellow/neutral).
 */
export type PlaneTheme = 'blue' | 'neutral' | 'red' | 'yellow';

export type ComponentTheme = 'blue' | 'neutral' | 'red' | 'green' | 'yellow';

export interface ThemeContextType {
  theme: MondrianTheme;
  setDarkMode: (on: boolean) => void;
}
