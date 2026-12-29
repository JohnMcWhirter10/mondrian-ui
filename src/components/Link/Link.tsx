import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import type { LinkProps } from './Link.types';
import './Link.css';

/**
 * Use <Link href="/work">Work</Link> in text and headings, not for actions.
 * With asChild, supply a single router link that forwards its ref and props.
 * external owns the new-tab behavior, including on a slotted anchor.
 */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ asChild, children, external, rel, ...props }, ref) => {
    const hintId = React.useId();
    const Comp = asChild ? Slot : 'a';
    const child = asChild ? children : null;
    const newTab = external && {
      'aria-describedby': [props['aria-describedby'], child?.props['aria-describedby'], hintId]
        .filter(Boolean).join(' '),
      target: '_blank',
      rel: [child?.props.rel, rel, 'noopener noreferrer'].filter(Boolean).join(' '),
    };

    return (
      <>
        <Comp {...props} rel={rel} {...newTab} ref={ref} className="mondrian-link">
          {child && newTab ? React.cloneElement(child, newTab) : children}
        </Comp>
        {external && <span hidden id={hintId}>Opens in a new tab</span>}
      </>
    );
  }
);

Link.displayName = 'Link';
