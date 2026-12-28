'use client';

import * as React from 'react';
import {
  ResizableProps,
  ResizablePanelProps,
  ResizableHandleProps,
} from './Resizable.types';
import './Resizable.css';

/** Percent moved per arrow key press; Shift moves 5x. */
const KEY_STEP = 2;

interface PanelLimits {
  min: number;
  max: number;
}

interface GroupContext {
  direction: 'horizontal' | 'vertical';
  sizes: number[];
  panelIds: string[];
  limits: React.MutableRefObject<PanelLimits[]>;
  groupRef: React.RefObject<HTMLDivElement>;
  resize: (handle: number, next: number) => void;
}

const GroupCtx = React.createContext<GroupContext | null>(null);
/** Panel index for a panel, or handle index (panel before it) for a handle. */
const IndexCtx = React.createContext(0);

const isPanel = (child: React.ReactNode) =>
  React.isValidElement(child) && child.type === ResizablePanel;

/** Starting sizes: explicit defaults first, the rest share what remains. */
const initialSizes = (panels: React.ReactElement<ResizablePanelProps>[]) => {
  const given = panels.reduce((sum, p) => sum + (p.props.defaultSize ?? 0), 0);
  const unset = panels.filter((p) => p.props.defaultSize === undefined).length;
  const share = unset ? Math.max(0, 100 - given) / unset : 0;
  return panels.map((p) => p.props.defaultSize ?? share);
};

/**
 * Split panes. Size is state held here in percent; the splitter moves one
 * boundary and trades size between its two neighbours, so the total stays
 * 100. Hand-rolled: a pointer handler plus keys is smaller than the
 * `react-resizable-panels` wrapper would be.
 *
 * Trap: panels and handles must be DIRECT children. The group finds them by
 * type, so a panel wrapped in your own component or a fragment is not seen.
 */
const Resizable = React.forwardRef<HTMLDivElement, ResizableProps>(
  (
    {
      direction = 'horizontal',
      theme = 'blue',
      activeTheme = 'red',
      onLayout,
      children,
      ...props
    },
    ref
  ) => {
    const groupRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => groupRef.current as HTMLDivElement);

    const items = React.Children.toArray(children);
    const panels = items.filter(
      isPanel
    ) as React.ReactElement<ResizablePanelProps>[];

    const groupId = React.useId();
    const panelIds = panels.map((panel, i) => panel.props.id || `${groupId}-panel-${i}`);
    const [sizes, setSizes] = React.useState(() => initialSizes(panels));
    const limits = React.useRef<PanelLimits[]>([]);
    limits.current = panels.map((p) => ({
      min: p.props.minSize ?? 10,
      max: p.props.maxSize ?? 100,
    }));

    // Keep one size per panel if panels are added or removed.
    const current =
      sizes.length === panels.length ? sizes : initialSizes(panels);

    const resize = React.useCallback(
      (handle: number, next: number) => {
        const a = limits.current[handle];
        const b = limits.current[handle + 1];
        if (!a || !b) return;
        const total = current[handle] + current[handle + 1];
        const lo = Math.max(a.min, total - b.max);
        const hi = Math.min(a.max, total - b.min);
        const value = Math.min(Math.max(next, lo), Math.max(lo, hi));
        if (value === current[handle]) return;
        const out = [...current];
        out[handle] = value;
        out[handle + 1] = total - value;
        setSizes(out);
        onLayout?.(out);
      },
      [current, onLayout]
    );

    let panelIndex = -1;
    return (
      <GroupCtx.Provider
        value={{ direction, sizes: current, panelIds, limits, groupRef, resize }}
      >
        <div
          ref={groupRef}
          role="group"
          className={`mondrian-resizable ${theme} mondrian-resizable-active-${activeTheme} mondrian-resizable-${direction}`}
          {...props}
        >
          {items.map((child, i) => {
            if (isPanel(child)) panelIndex += 1;
            // A handle sits after panel `panelIndex`.
            return (
              <IndexCtx.Provider
                key={React.isValidElement(child) ? (child.key ?? i) : i}
                value={Math.max(panelIndex, 0)}
              >
                {child}
              </IndexCtx.Provider>
            );
          })}
        </div>
      </GroupCtx.Provider>
    );
  }
);
Resizable.displayName = 'Resizable';

const ResizablePanel = React.forwardRef<HTMLDivElement, ResizablePanelProps>(
  // The group reads defaultSize, minSize and maxSize from the element's
  // props; they must not reach the DOM.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ({ defaultSize, minSize, maxSize, ...props }, ref) => {
    const group = React.useContext(GroupCtx);
    const index = React.useContext(IndexCtx);
    const size = group?.sizes[index] ?? 100;
    return (
      <div
        ref={ref}
        className="mondrian-resizable-panel"
        data-size={Math.round(size * 100) / 100}
        {...props}
        id={group?.panelIds[index] ?? props.id}
        style={{ flexBasis: `${size}%` }}
      />
    );
  }
);
ResizablePanel.displayName = 'ResizablePanel';

const ResizableHandle = React.forwardRef<HTMLDivElement, ResizableHandleProps>(
  ({ 'aria-label': ariaLabel = 'Resize', onKeyDown, ...props }, ref) => {
    const group = React.useContext(GroupCtx);
    const index = React.useContext(IndexCtx);
    const [dragging, setDragging] = React.useState(false);
    const start = React.useRef({ pointer: 0, size: 0 });
    if (!group) return null;

    const { direction, sizes, limits, groupRef, resize } = group;
    const horizontal = direction === 'horizontal';
    const value = sizes[index] ?? 0;
    const a = limits.current[index];
    const b = limits.current[index + 1];
    const total = (sizes[index] ?? 0) + (sizes[index + 1] ?? 0);
    const min = a && b ? Math.max(a.min, total - b.max) : 0;
    const max = a && b ? Math.min(a.max, total - b.min) : 100;

    const pointerOf = (e: React.PointerEvent) =>
      horizontal ? e.clientX : e.clientY;

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      start.current = { pointer: pointerOf(e), size: value };
      e.currentTarget.setPointerCapture?.(e.pointerId);
      setDragging(true);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging) return;
      const rect = groupRef.current?.getBoundingClientRect();
      const length = rect ? (horizontal ? rect.width : rect.height) : 0;
      if (!length) return;
      const delta = ((pointerOf(e) - start.current.pointer) / length) * 100;
      resize(index, start.current.size + delta);
    };

    const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      setDragging(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      const step = KEY_STEP * (e.shiftKey ? 5 : 1);
      const back = horizontal ? 'ArrowLeft' : 'ArrowUp';
      const forward = horizontal ? 'ArrowRight' : 'ArrowDown';
      let next: number | null = null;
      if (e.key === back) next = value - step;
      else if (e.key === forward) next = value + step;
      else if (e.key === 'Home') next = min;
      else if (e.key === 'End') next = max;
      if (next === null) return;
      e.preventDefault();
      resize(index, next);
    };

    return (
      <div
        ref={ref}
        role="separator"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-controls={group.panelIds[index]}
        aria-orientation={horizontal ? 'vertical' : 'horizontal'}
        aria-valuenow={Math.round(value)}
        aria-valuemin={Math.round(min)}
        aria-valuemax={Math.round(max)}
        className="mondrian-resizable-handle"
        data-dragging={dragging ? '' : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        {...props}
      >
        <span className="mondrian-resizable-grip" aria-hidden="true" />
      </div>
    );
  }
);
ResizableHandle.displayName = 'ResizableHandle';

export { Resizable, ResizablePanel, ResizableHandle };
