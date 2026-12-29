import * as React from 'react';
import type { ComponentTheme } from '../../themes';

export type BadgeTheme = ComponentTheme;

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'className' | 'style'> {
  /**
   * The single color plane behind the label.
   * Reserve green for confirmed success. Neutral follows the current mode.
   * @default "blue"
   */
  theme?: BadgeTheme;

  /**
   * Size from the library scale.
   * @default "default"
   */
  size?: 'default' | 'sm' | 'lg';
}
