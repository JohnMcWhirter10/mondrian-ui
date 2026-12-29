import * as React from 'react';
import type { PlaneTheme } from '../../themes/Theme.types';

/** Spacing scale names drawn from the --mondrian-spacing-* variables. */
export type GridGap = 'none' | 'small' | 'medium' | 'large';

type TrackCount = 1 | 2 | 3 | 4 | 5 | 6;

export interface GridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /**
   * Equal columns, a CSS template, or 1–6 columns at base, md (48rem) and lg (64rem).
   * @default 12
   */
  columns?: number | string | { base: TrackCount; md?: TrackCount; lg?: TrackCount };

  /**
   * Spacing between items. Ignored when `lines` is true.
   * @default "none"
   */
  gap?: GridGap;

  /**
   * Draw visible grid lines between items: uniform hairlines. Lined items use the same padding and type as Table.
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
