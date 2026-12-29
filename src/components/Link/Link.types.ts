import type * as React from 'react';

export type LinkProps = Omit<
  React.ComponentPropsWithoutRef<'a'>,
  'className' | 'style' | 'href' | 'children'
> & {
  /** Open in a new tab with a screen-reader hint. */
  external?: boolean;
} & (
  | { asChild?: false; href: string; children: React.ReactNode }
  | { asChild: true; href?: never; children: React.ReactElement<React.AnchorHTMLAttributes<HTMLAnchorElement>> }
);
