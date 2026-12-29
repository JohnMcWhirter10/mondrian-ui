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
  sidebarId?: string;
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
 * expanded). The toggle controls the always-mounted aside.
 * Collapsed is an icon strip; labels stay in the DOM for screen readers.
 */
const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    {
      children,
      id,
      theme = 'blue',
      width = 'auto',
      collapsed,
      defaultCollapsed = false,
      onCollapsedChange,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const sidebarId = id ?? generatedId;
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
          id={sidebarId}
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
          <SidebarContext.Provider
            value={{ collapsed: isCollapsed, width, sidebarId }}
          >
            {children}
          </SidebarContext.Provider>
        </aside>
      </CollapsiblePrimitive.Root>
    );
  }
);
Sidebar.displayName = 'Sidebar';

type SidebarBarProps = SidebarSectionProps & {
  /** Use named icon controls that can stack in the collapsed rail. */
  layout?: 'text' | 'actions';
};

const SidebarHeader = React.forwardRef<HTMLDivElement, SidebarBarProps>(
  ({ layout, ...props }, ref) => (
    <div ref={ref} className="mondrian-sidebar-header" data-layout={layout} {...props} />
  )
);
SidebarHeader.displayName = 'SidebarHeader';

const SidebarContent = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  (props, ref) => (
    <div ref={ref} className="mondrian-sidebar-content" {...props} />
  )
);
SidebarContent.displayName = 'SidebarContent';

const SidebarFooter = React.forwardRef<HTMLDivElement, SidebarBarProps>(
  ({ layout, ...props }, ref) => (
    <div ref={ref} className="mondrian-sidebar-footer" data-layout={layout} {...props} />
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
  ({ icon, variant, active = false, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const { collapsed } = React.useContext(SidebarContext);
    const child = asChild
      ? React.Children.only(children as React.ReactElement<React.PropsWithChildren>)
      : null;
    const label = child ? child.props.children : children;
    const content = (
      <>
        {icon && (
          <span className="mondrian-sidebar-item-icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <span className="mondrian-sidebar-item-label">{label}</span>
      </>
    );
    return (
      <Comp
        ref={ref}
        className="mondrian-sidebar-item"
        data-variant={variant}
        title={collapsed && typeof label === 'string' ? label : undefined}
        aria-current={active ? 'page' : undefined}
        data-active={active ? '' : undefined}
        {...(asChild ? {} : { type: 'button' })}
        {...props}
      >
        {child ? React.cloneElement(child, undefined, content) : content}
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
    const { collapsed, width, sidebarId } = React.useContext(SidebarContext);
    const open = !collapsed;
    // A pinned sidebar has nothing to toggle.
    if (width !== 'auto') return null;

    return (
      <CollapsiblePrimitive.Trigger
        ref={ref}
        className="mondrian-sidebar-toggle"
        aria-controls={sidebarId}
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
    const [pos, setPos] = React.useState({ top: 0, left: 0, flipped: false });
    const rowRef = React.useRef<HTMLButtonElement>(null);
    const panelRef = React.useRef<HTMLDivElement>(null);
    const timer = React.useRef<ReturnType<typeof setTimeout>>();
    const panelId = React.useId();

    const show = () => {
      clearTimeout(timer.current);
      if (disabled) return;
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
      const flipped = left + box.width > window.innerWidth - edge;
      if (flipped) {
        left = Math.max(edge, sideBox.left - box.width);
      }
      setPos((p) =>
        p.top === top && p.left === left && p.flipped === flipped
          ? p
          : { top, left, flipped }
      );
    }, [open]);

    // A fixed panel would be left behind by scrolling or resizing.
    React.useEffect(() => {
      if (!open) return;
      const close = () => {
        if (panelRef.current?.contains(document.activeElement)) {
          rowRef.current?.focus({ preventScroll: true });
        }
        setOpen(false);
      };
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
      timer.current = setTimeout(() => {
        if (!panelRef.current?.contains(document.activeElement)) setOpen(false);
      }, 120);
    };
    React.useEffect(() => () => clearTimeout(timer.current), []);

    const focusFirst = () =>
      requestAnimationFrame(() =>
        panelRef.current
          ?.querySelector<HTMLElement>('button:not(:disabled), a[href]')
          ?.focus()
      );

    const handleCloseKey = (e: React.KeyboardEvent) => {
      if (!open || (e.key !== 'Escape' && e.key !== 'ArrowLeft')) return;
      e.preventDefault();
      e.stopPropagation();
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
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          data-parent=""
          onClick={show}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              show();
              focusFirst();
            } else handleCloseKey(e);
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
            data-side={pos.flipped ? 'left' : 'right'}
            style={{ top: pos.top, left: pos.left }}
            onKeyDown={handleCloseKey}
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
