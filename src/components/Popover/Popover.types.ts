/**
 * Popover Component Types
 */

import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';

export type PopoverProps = React.ComponentProps<typeof PopoverPrimitive.Root>;

export type PopoverTriggerProps = Omit<
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Trigger>,
  'className' | 'style'
>;

export type PopoverAnchorProps = Omit<
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Anchor>,
  'className' | 'style'
>;

export type PopoverCloseProps = Omit<
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Close>,
  'className' | 'style'
>;

/**
 * PopoverContent props (excluding className and style). `side`, `align` and the other
 * placement props come straight from Radix.
 */
export type PopoverContentProps = Omit<
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>,
  'className' | 'style'
>;
