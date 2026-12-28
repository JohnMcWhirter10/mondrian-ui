import * as React from 'react';
import { ComponentTheme } from '../../themes';

export type ResizableTheme = ComponentTheme;

export type ResizableDirection = 'horizontal' | 'vertical';

/**
 * Panels and handles must be direct children of `Resizable`.
 */
export type ResizableProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
> & {
  /**
   * `horizontal` places panels side by side; `vertical` stacks them.
   * @default "horizontal"
   */
  direction?: ResizableDirection;
  /**
   * Plane colour of the grip at rest.
   * @default "blue"
   */
  theme?: ResizableTheme;
  /**
   * Plane colour of the grip while it is pressed and dragged.
   * @default "red"
   */
  activeTheme?: ResizableTheme;
  /** Called with every panel size (percent) whenever a splitter moves. */
  onLayout?: (sizes: number[]) => void;
};

export type ResizablePanelProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
> & {
  /**
   * Starting size as a percentage. Panels without one share what is left.
   */
  defaultSize?: number;
  /**
   * Smallest size as a percentage
   * @default 10
   */
  minSize?: number;
  /**
   * Largest size as a percentage
   * @default 100
   */
  maxSize?: number;
};

export type ResizableHandleProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style' | 'children' | 'role'
> & {
  /** Accessible name. @default "Resize" */
  'aria-label'?: string;
};
