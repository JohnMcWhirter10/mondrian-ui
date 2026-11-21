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
  SidebarSubProps,
} from './Sidebar.types';
import './Sidebar.css';

interface SidebarState {
  collapsed: boolean;
  width: 'auto' | 'icon' | 'full';
}
const SidebarContext = React.createContext<SidebarState>({
  collapsed: false,
  width: 'auto',
});

/**
 * App column. `width` picks the rule: `auto` lets the user collapse it,
 * `icon` and `full` pin it. State comes from Radix Collapsible (open =
 * expanded), so the toggle gets aria-expanded and aria-controls for free.
 * Collapsed is an icon strip; labels stay in the DOM for screen readers.
 */
const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    {
      children,
      theme = 'blue',
      width = 'auto',
      collapsed,
      defaultCollapsed = false,
      onCollapsedChange,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultCollapsed);
    const isCollapsed =
      width === 'icon' ? true : width === 'full' ? false : (collapsed ?? inner);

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
          <SidebarContext.Provider value={{ collapsed: isCollapsed, width }}>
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
    const { collapsed } = React.useContext(SidebarContext);
    return (
      <Comp
        ref={ref}
        className="mondrian-sidebar-item"
        title={collapsed && typeof children === 'string' ? children : undefined}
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
    const { collapsed, width } = React.useContext(SidebarContext);
    const open = !collapsed;
    // A pinned sidebar has nothing to toggle.
    if (width !== 'auto') return null;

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

/**
 * A parent row whose children fan out to the side on hover or focus, the
 * way a DropdownMenu submenu does. The panel is `position: fixed` and placed
 * from the row's rectangle, so the content column's scrolling never clips it.
 * Keys: Right, Enter or Space opens; Left or Escape closes.
 */
const SidebarSub = React.forwardRef<HTMLDivElement, SidebarSubProps>(
  (
    { label, icon, active = false, disabled = false, children, ...props },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [pos, setPos] = React.useState({ top: 0, left: 0 });
    const rowRef = React.useRef<HTMLButtonElement>(null);
    const panelRef = React.useRef<HTMLDivElement>(null);
    const timer = React.useRef<ReturnType<typeof setTimeout>>();
    const panelId = React.useId();

    const show = () => {
      clearTimeout(timer.current);
      if (disabled) return;
      const row = rowRef.current?.getBoundingClientRect();
      // Start at the sidebar's outer edge, past its heavy rule.
      const edge = rowRef.current?.closest('aside')?.getBoundingClientRect();
      if (row) setPos({ top: row.top, left: (edge ?? row).right });
      setOpen(true);
    };

    // Make room: once the panel is measured, keep it inside the viewport.
    // Slide up if it would run off the bottom; open to the left if it would
    // run off the right.
    React.useLayoutEffect(() => {
      const panel = panelRef.current;
      const row = rowRef.current;
      if (!open || !panel || !row) return;
      const edge = 8;
      const box = panel.getBoundingClientRect();
      const rowBox = row.getBoundingClientRect();
      const sideBox = (row.closest('aside') ?? row).getBoundingClientRect();
      let { top, left } = { top: rowBox.top, left: sideBox.right };
      if (top + box.height > window.innerHeight - edge) {
        top = Math.max(edge, window.innerHeight - edge - box.height);
      }
      if (left + box.width > window.innerWidth - edge) {
        left = Math.max(edge, sideBox.left - box.width);
      }
      setPos((p) => (p.top === top && p.left === left ? p : { top, left }));
    }, [open]);

    // A fixed panel would be left behind by scrolling or resizing.
    React.useEffect(() => {
      if (!open) return;
      const close = () => setOpen(false);
      window.addEventListener('scroll', close, true);
      window.addEventListener('resize', close);
      return () => {
        window.removeEventListener('scroll', close, true);
        window.removeEventListener('resize', close);
      };
    }, [open]);
    const hide = () => {
      clearTimeout(timer.current);
      setOpen(false);
    };
    const hideSoon = () => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setOpen(false), 120);
    };
    React.useEffect(() => () => clearTimeout(timer.current), []);

    const focusFirst = () =>
      requestAnimationFrame(() =>
        panelRef.current
          ?.querySelector<HTMLElement>('button:not(:disabled), a[href]')
          ?.focus()
      );

    const closeAndReturn = () => {
      hide();
      rowRef.current?.focus();
    };

    return (
      <div
        ref={ref}
        className="mondrian-sidebar-sub"
        onPointerEnter={show}
        onPointerLeave={hideSoon}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hide();
        }}
        {...props}
      >
        <SidebarItem
          ref={rowRef}
          icon={icon}
          active={active}
          disabled={disabled}
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          data-parent=""
          onClick={show}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              show();
              focusFirst();
            } else if (e.key === 'Escape') hide();
          }}
        >
          {label}
        </SidebarItem>
        {open && (
          <div
            ref={panelRef}
            id={panelId}
            role="group"
            aria-label={label}
            className="mondrian-sidebar-sub-panel"
            style={{ top: pos.top, left: pos.left }}
            onKeyDown={(e) => {
              if (e.key === 'Escape' || e.key === 'ArrowLeft') {
                e.preventDefault();
                closeAndReturn();
              }
            }}
          >
            {children}
          </div>
        )}
      </div>
    );
  }
);
SidebarSub.displayName = 'SidebarSub';

export {
  Sidebar,
  SidebarSub,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarItem,
  SidebarToggle,
};
