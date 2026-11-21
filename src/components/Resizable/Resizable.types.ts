import * as React from 'react';

export type ResizableDirection = 'horizontal' | 'vertical';

export type ResizableProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  /**
   * `horizontal` places panels side by side; `vertical` stacks them.
   * @default "horizontal"
   */
  direction?: ResizableDirection;
  /** Called with every panel size (percent) whenever a splitter moves. */
  onLayout?: (sizes: number[]) => void;
};

export type ResizablePanelProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className'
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
  'className' | 'children' | 'role'
> & {
  /** Accessible name. @default "Resize" */
  'aria-label'?: string;
};
