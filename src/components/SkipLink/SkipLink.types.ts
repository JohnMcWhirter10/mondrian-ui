import type * as React from 'react';

export interface SkipLinkProps extends Omit<
  React.ComponentPropsWithoutRef<'a'>,
  'className' | 'style' | 'href' | 'target' | 'download'
> {
  /** Fragment matching the focusable main landmark's id. */
  href: `#${string}`;
}
