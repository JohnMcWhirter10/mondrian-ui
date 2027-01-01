import * as React from 'react';
import { IconProps } from './icon.types';
import { getIconA11y } from './iconA11y';

/**
 * Plus Icon - follows Mondrian styling principles with rectangular shapes only
 * Shares the centered horizontal bar with Dash.
 */
export const Plus = React.forwardRef<SVGSVGElement, IconProps>(
  ({ color = 'currentColor', size = 24, title, ...props }, ref) => {
    const { svgProps, titleNode } = getIconA11y(title, props);
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="square"
        strokeLinejoin="miter"
        {...svgProps}
      >
        {titleNode}
        <rect x="5" y="10.5" width="14" height="3" />
        <rect x="10.5" y="5" width="3" height="14" />
      </svg>
    );
  }
);

Plus.displayName = 'Plus';
