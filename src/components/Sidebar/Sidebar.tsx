'use client';

import * as React from 'react';
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';
import { Slot } from '@radix-ui/react-slot';
import {
  SidebarProps,
  SidebarSectionProps,
  SidebarGroupProps,
  SidebarItemProps,
  SidebarToggleProps,
} from './Sidebar.types';
import './Sidebar.css';

const SidebarContext = React.createContext(false);

/**
 * Collapsible app column. State comes from Radix Collapsible (open = expanded),
 * so the toggle gets aria-expanded and aria-controls for free. Collapsed
 * narrows to an icon strip; labels stay in the DOM for screen readers.
 */
const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    {
      children,
      theme = 'blue',
      collapsed,
      defaultCollapsed = false,
      onCollapsedChange,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultCollapsed);
    const isCollapsed = collapsed ?? inner;

    const handleOpenChange = (open: boolean) => {
      setInner(!open);
      onCollapsedChange?.(!open);
    };

    return (
      <CollapsiblePrimitive.Root
        asChild
        open={!isCollapsed}
        onOpenChange={handleOpenChange}
      >
        <aside
          ref={ref}
          className={[
            'mondrian-sidebar',
            theme,
            isCollapsed ? 'mondrian-sidebar-collapsed' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        >
          <SidebarContext.Provider value={isCollapsed}>
            {children}
          </SidebarContext.Provider>
        </aside>
      </CollapsiblePrimitive.Root>
    );
  }
);
Sidebar.displayName = 'Sidebar';

const SidebarHeader = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  (props, ref) => (
    <div ref={ref} className="mondrian-sidebar-header" {...props} />
  )
);
SidebarHeader.displayName = 'SidebarHeader';

const SidebarContent = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  (props, ref) => (
    <div ref={ref} className="mondrian-sidebar-content" {...props} />
  )
);
SidebarContent.displayName = 'SidebarContent';

const SidebarFooter = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  (props, ref) => (
    <div ref={ref} className="mondrian-sidebar-footer" {...props} />
  )
);
SidebarFooter.displayName = 'SidebarFooter';

const SidebarGroup = React.forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ label, children, ...props }, ref) => {
    const labelId = React.useId();
    return (
      <div
        ref={ref}
        role="group"
        aria-labelledby={label ? labelId : undefined}
        className="mondrian-sidebar-group"
        {...props}
      >
        {label && (
          <div id={labelId} className="mondrian-sidebar-group-label">
            {label}
          </div>
        )}
        {children}
      </div>
    );
  }
);
SidebarGroup.displayName = 'SidebarGroup';

const SidebarItem = React.forwardRef<HTMLButtonElement, SidebarItemProps>(
  ({ icon, active = false, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className="mondrian-sidebar-item"
        aria-current={active ? 'page' : undefined}
        data-active={active ? '' : undefined}
        {...(asChild ? {} : { type: 'button' })}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {icon && (
              <span className="mondrian-sidebar-item-icon" aria-hidden="true">
                {icon}
              </span>
            )}
            <span className="mondrian-sidebar-item-label">{children}</span>
          </>
        )}
      </Comp>
    );
  }
);
SidebarItem.displayName = 'SidebarItem';

const SidebarToggle = React.forwardRef<HTMLButtonElement, SidebarToggleProps>(
  (
    {
      collapseLabel = 'Collapse sidebar',
      expandLabel = 'Expand sidebar',
      'aria-label': ariaLabel,
      ...props
    },
    ref
  ) => {
    const collapsed = React.useContext(SidebarContext);
    const open = !collapsed;

    return (
      <CollapsiblePrimitive.Trigger
        ref={ref}
        className="mondrian-sidebar-toggle"
        aria-label={ariaLabel ?? (open ? collapseLabel : expandLabel)}
        {...props}
      >
        <span className="mondrian-sidebar-toggle-glyph" aria-hidden="true" />
      </CollapsiblePrimitive.Trigger>
    );
  }
);
SidebarToggle.displayName = 'SidebarToggle';

export {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarItem,
  SidebarToggle,
};
