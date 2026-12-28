'use client';

import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { PopoverContentProps } from './Popover.types';
import './Popover.css';

export const Popover = PopoverPrimitive.Root;

export const PopoverTrigger: React.ForwardRefExoticComponent<
  Omit<React.ComponentProps<typeof PopoverPrimitive.Trigger>, 'className' | 'style'>
> = PopoverPrimitive.Trigger;

export const PopoverAnchor: React.ForwardRefExoticComponent<
  Omit<React.ComponentProps<typeof PopoverPrimitive.Anchor>, 'className' | 'style'>
> = PopoverPrimitive.Anchor;

export const PopoverClose: React.ForwardRefExoticComponent<
  Omit<React.ComponentProps<typeof PopoverPrimitive.Close>, 'className' | 'style'>
> = PopoverPrimitive.Close;

export const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>(({ sideOffset = 6, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className="mondrian-popover-content"
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;
