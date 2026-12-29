import * as React from 'react';
import type { ToggleProps } from '../Toggle/Toggle.types';

export type DarkModeToggleProps = Omit<
  ToggleProps,
  'checked' | 'defaultChecked' | 'onCheckedChange' | 'children'
> & (
  | { iconOnly?: false; children: React.ReactNode }
  /** Supply a stable name; the switch announces its checked state. */
  | { iconOnly: true; 'aria-label': string; children?: never }
);
