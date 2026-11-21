import * as React from 'react';
import { ComponentTheme } from '../../themes';

export type SidebarTheme = ComponentTheme;

export type SidebarProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  'className' | 'onChange'
> & {
  /**
   * Plane colour of the active item
   * @default "blue"
   */
  theme?: SidebarTheme;
  /** Controlled collapsed state. */
  collapsed?: boolean;
  /**
   * Initial collapsed state when uncontrolled
   * @default false
   */
  defaultCollapsed?: boolean;
  /** Called when the collapse control is used. */
  onCollapsedChange?: (collapsed: boolean) => void;
};

export type SidebarSectionProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className'
>;

export type SidebarGroupProps = SidebarSectionProps & {
  /** Visible heading for the group. Hidden in the collapsed strip. */
  label?: string;
};

export type SidebarItemProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'className'
> & {
  /** Icon shown in both states. Decorative: the label names the item. */
  icon?: React.ReactNode;
  /**
   * Marks the current page. Sets `aria-current="page"`.
   * @default false
   */
  active?: boolean;
  /**
   * Render the child (for example a router link) instead of a button
   * @default false
   */
  asChild?: boolean;
};

export type SidebarToggleProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'className' | 'children'
> & {
  /** Accessible name while expanded. @default "Collapse sidebar" */
  collapseLabel?: string;
  /** Accessible name while collapsed. @default "Expand sidebar" */
  expandLabel?: string;
};
