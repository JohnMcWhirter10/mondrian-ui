import * as React from 'react';
import { ComponentTheme } from '../../themes';

export type SidebarTheme = ComponentTheme;

export type SidebarWidth = 'auto' | 'icon' | 'full';

export type SidebarProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  'className' | 'style' | 'onChange'
> & {
  /**
   * Plane colour of the active item
   * @default "blue"
   */
  theme?: SidebarTheme;
  /**
   * How wide the sidebar is allowed to be.
   * - `auto`: the user can collapse and expand it (shows the toggle).
   * - `icon`: always the icon strip. No toggle.
   * - `full`: always icon plus name. No toggle.
   * @default "auto"
   */
  width?: SidebarWidth;
  /** Controlled collapsed state. Only used when `width` is `auto`. */
  collapsed?: boolean;
  /**
   * Start collapsed when uncontrolled. Only used when `width` is `auto`.
   * @default false
   */
  defaultCollapsed?: boolean;
  /** Called when the collapse control is used. */
  onCollapsedChange?: (collapsed: boolean) => void;
};

export type SidebarSectionProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
>;

export type SidebarGroupProps = SidebarSectionProps & {
  /** Visible heading for the group. Hidden in the collapsed strip. */
  label?: string;
};

export type SidebarItemProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'className' | 'style'
> & {
  /** Icon shown in both states. Decorative: the label names the item. */
  icon?: React.ReactNode;
  /** Fill the active link instead of marking only its edge. */
  variant?: 'default' | 'filled';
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
  'className' | 'style' | 'children'
> & {
  /** Accessible name while expanded. @default "Collapse sidebar" */
  collapseLabel?: string;
  /** Accessible name while collapsed. @default "Expand sidebar" */
  expandLabel?: string;
};

export type SidebarSubProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'className' | 'style'
> & {
  /** Name of the parent row. Also names the fan-out panel. */
  label: string;
  /** Icon for the parent row. Decorative. */
  icon?: React.ReactNode;
  /**
   * Marks the parent of the current page.
   * @default false
   */
  active?: boolean;
  /**
   * Disable the parent row and its fan-out.
   * @default false
   */
  disabled?: boolean;
};
