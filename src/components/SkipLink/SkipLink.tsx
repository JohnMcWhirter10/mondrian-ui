import * as React from 'react';
import type { SkipLinkProps } from './SkipLink.types';
import './SkipLink.css';

/**
 * Put <SkipLink href="#content" /> before navigation and give the destination
 * <main id="content" tabIndex={-1}> so native fragment navigation moves focus.
 * Unlike VisuallyHidden, this link becomes visible on focus.
 */
export const SkipLink = React.forwardRef<HTMLAnchorElement, SkipLinkProps>(
  ({ children = 'Skip to main content', ...props }, ref) => (
    <a {...props} ref={ref} className="mondrian-skip-link">
      {children}
    </a>
  )
);

SkipLink.displayName = 'SkipLink';
