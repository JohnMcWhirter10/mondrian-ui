import * as React from 'react';
import type { PlaneTheme } from '../../themes/Theme.types';

/** Spacing scale names drawn from the --mondrian-spacing-* variables. */
export type GridGap = 'none' | 'small' | 'medium' | 'large';

export interface GridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /**
   * Number of equal columns, or a CSS grid-template-columns value.
   * @default 12
   */
  columns?: number | string;

  /**
   * Spacing between items. Ignored when `lines` is true.
   * @default "none"
   */
  gap?: GridGap;

  /**
   * Draw visible grid lines between items: base weight verticals and
   * heavy horizontals. Lined items use the same padding and type as Table.
   * @default false
   */
  lines?: boolean;

  /**
   * Color of the first item when `lines` is true.
   * @default "neutral"
   */
  theme?: PlaneTheme;
}

export interface GridItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /**
   * Number of columns the item spans.
   */
  span?: number;

  /**
   * Number of rows the item spans.
   */
  rowSpan?: number;
}
