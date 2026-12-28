/**
 * Dialog Component Types
 */

import * as DialogPrimitive from '@radix-ui/react-dialog';
import React from 'react';
import { ComponentTheme } from '../../themes';

/**
 * Theme variants for Mondrian UI components
 */
export type MondrianTheme = ComponentTheme;

/**
 * Size variants for Mondrian UI components
 */
export type MondrianSize = 'default' | 'sm' | 'lg';

/**
 * Base Dialog props (Root component)
 */
export type DialogProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Root
>;

/**
 * DialogContent props (excluding className and style)
 */
export type DialogContentProps = Omit<
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
  'className' | 'style'
> & {
  /**
   * The theme variant for the dialog content
   * @default "blue"
   */
  theme?: MondrianTheme;

  /**
   * The size variant for the dialog content
   * @default "default"
   */
  size?: MondrianSize;
};

/**
 * DialogTrigger props (excluding className and style)
 */
export type DialogTriggerProps = Omit<
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>,
  'className' | 'style'
> & {
  /**
   * When true, the component renders its children directly with props forwarded.
   * @default false
   */
  asChild?: boolean;

  /**
   * The theme variant for the trigger button
   * @default "blue"
   */
  theme?: MondrianTheme;

  /**
   * The size variant for the trigger button
   * @default "default"
   */
  size?: MondrianSize;
};

/**
 * DialogOverlay props (excluding className and style)
 */
export type DialogOverlayProps = Omit<
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>,
  'className' | 'style'
>;

/**
 * DialogClose props (excluding className and style)
 */
export type DialogCloseProps = Omit<
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close>,
  'className' | 'style'
>;

/**
 * DialogTitle props (excluding className and style)
 */
export type DialogTitleProps = Omit<
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>,
  'className' | 'style'
>;

/**
 * DialogDescription props (excluding className and style)
 */
export type DialogDescriptionProps = Omit<
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>,
  'className' | 'style'
>;

/**
 * DialogHeader props (excluding className and style)
 */
export type DialogHeaderProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
>;

/**
 * DialogFooter props (excluding className and style)
 */
export type DialogFooterProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
>;
