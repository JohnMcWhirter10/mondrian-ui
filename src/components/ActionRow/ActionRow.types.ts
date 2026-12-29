import type * as React from 'react';

export type ActionRowProps = Omit<
  React.ComponentPropsWithoutRef<'div'>,
  'className' | 'style'
>;
