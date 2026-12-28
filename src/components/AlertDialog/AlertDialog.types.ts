/**
 * AlertDialog Component Types
 */

import * as React from 'react';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import { ComponentTheme } from '../../themes';

export type AlertDialogProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Root
>;

export type AlertDialogTriggerProps = Omit<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Trigger>,
  'className' | 'style'
>;

/**
 * AlertDialogContent props (excluding className and style)
 */
export type AlertDialogContentProps = Omit<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>,
  'className' | 'style'
> & {
  /**
   * Plane colour of the swatch pinned to the frame.
   * @default "red"
   */
  theme?: ComponentTheme;
};

type ActionBase = Omit<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>,
  'className' | 'style'
>;

/**
 * AlertDialogAction props (excluding className and style)
 */
export type AlertDialogActionProps = ActionBase & {
  /**
   * Colour of the confirm button.
   * @default "red"
   */
  theme?: ComponentTheme;
};

/**
 * AlertDialogCancel props (excluding className and style)
 */
export type AlertDialogCancelProps = ActionBase & {
  /**
   * Colour of the cancel button.
   * @default "neutral"
   */
  theme?: ComponentTheme;
};

export type AlertDialogTitleProps = Omit<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>,
  'className' | 'style'
>;

export type AlertDialogDescriptionProps = Omit<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>,
  'className' | 'style'
>;

export type AlertDialogHeaderProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
>;

export type AlertDialogFooterProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
>;
