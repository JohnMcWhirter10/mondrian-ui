import * as React from 'react';
import type { PlaneTheme } from '../../themes/Theme.types';
import { ScrollAreaProps } from '../ScrollArea/ScrollArea.types';

export interface TableProps
  extends Omit<React.ComponentPropsWithoutRef<'table'>, 'className' | 'style'> {
  /**
   * Theme of the horizontal scrollbar thumb.
   * @default "blue"
   */
  scrollTheme?: ScrollAreaProps['theme'];

  /**
   * Color of the small corner swatch on the first header cell.
   * @default "blue"
   */
  theme?: PlaneTheme;
}

export interface TableHeaderProps
  extends Omit<React.ComponentPropsWithoutRef<'thead'>, 'className' | 'style'> {}

export interface TableBodyProps
  extends Omit<React.ComponentPropsWithoutRef<'tbody'>, 'className' | 'style'> {}

export interface TableFooterProps
  extends Omit<React.ComponentPropsWithoutRef<'tfoot'>, 'className' | 'style'> {}

export interface TableRowProps
  extends Omit<React.ComponentPropsWithoutRef<'tr'>, 'className' | 'style'> {}

export interface TableHeadProps
  extends Omit<React.ComponentPropsWithoutRef<'th'>, 'className' | 'style'> {}

export interface TableCellProps
  extends Omit<React.ComponentPropsWithoutRef<'td'>, 'className' | 'style'> {}

export interface TableCaptionProps
  extends Omit<React.ComponentPropsWithoutRef<'caption'>, 'className' | 'style'> {}
