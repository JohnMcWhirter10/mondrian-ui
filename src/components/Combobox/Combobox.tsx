'use client';

import * as React from 'react';
import { Content, Portal } from '@radix-ui/react-popover';
import { Popover, PopoverAnchor } from '../Popover';
import { Input } from '../Input';
import type { ComboboxOption, ComboboxProps } from './Combobox.types';
import './Combobox.css';

export const Combobox = React.forwardRef<HTMLInputElement, ComboboxProps>(
  (
    {
      id,
      options,
      value,
      defaultValue,
      onValueChange,
      theme = 'blue',
      disabled,
      ...props
    },
    ref
  ) => {
    const listId = React.useId();
    const [localValue, setLocalValue] = React.useState(defaultValue);
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState<string>();
    const [highlight, setHighlight] = React.useState<string>();
    const selected = options.find(
      (item) => item.value === (value ?? localValue)
    );
    const matches = options.filter((item) =>
      item.label.toLowerCase().includes(query?.toLowerCase() ?? '')
    );
    const enabled = matches.filter((item) => !item.disabled);
    const active = enabled.find((item) => item.value === highlight);
    const expanded = open && !disabled;
    const activeId =
      expanded && active ? `${listId}-${matches.indexOf(active)}` : undefined;

    // Radix sizes the portal after mounting. Recheck the active row on resize.
    const [popup, setPopup] = React.useState<HTMLDivElement | null>(null);
    React.useEffect(() => {
      if (!popup || !activeId) return;
      const row = document.getElementById(activeId);
      const reveal = () => row?.scrollIntoView({ block: 'nearest' });
      reveal();
      const observer = new ResizeObserver(reveal);
      observer.observe(popup);
      return () => observer.disconnect();
    }, [popup, activeId]);

    function close() {
      setOpen(false);
      setQuery(undefined);
      setHighlight(undefined);
    }

    React.useEffect(() => {
      if (disabled) close();
    }, [disabled]);

    function select(option: ComboboxOption) {
      if (option.disabled) return;
      if (value === undefined) setLocalValue(option.value);
      onValueChange?.(option.value);
      close();
    }

    function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
      if (event.nativeEvent.isComposing) return;
      const { key } = event;
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        setOpen(true);
        const index = active ? enabled.indexOf(active) : -1;
        const next = key === 'ArrowDown' ? index + 1 : index - 1;
        setHighlight(
          (
            enabled[next] ??
            enabled[key === 'ArrowDown' ? 0 : enabled.length - 1]
          )?.value
        );
      } else if (expanded && key === 'Enter' && active) {
        event.preventDefault();
        select(active);
      } else if (expanded && (key === 'Tab' || key === 'Escape')) {
        if (key === 'Escape') event.preventDefault();
        close();
      }
    }

    return (
      <Popover open={expanded} onOpenChange={(next) => !next && close()}>
        <PopoverAnchor asChild>
          <Input
            {...props}
            id={id}
            ref={ref}
            theme={theme}
            disabled={disabled}
            role="combobox"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={expanded}
            aria-controls={expanded ? listId : undefined}
            aria-activedescendant={activeId}
            value={query ?? selected?.label ?? ''}
            onClick={() => setOpen(true)}
            onKeyDown={onKeyDown}
            onChange={(event) => {
              setQuery(event.target.value);
              setHighlight(undefined);
              setOpen(true);
            }}
          />
        </PopoverAnchor>
        {/* Use the positioning primitive without PopoverContent's dialog frame. */}
        <Portal>
          <Content
            role="presentation"
            className={`mondrian-combobox mondrian-combobox-${theme}`}
            ref={setPopup}
            sideOffset={6}
            collisionPadding={8}
            onFocus={(event) => {
              // Finish the scrollbar focus event before returning to the input.
              const panel = event.currentTarget;
              requestAnimationFrame(() => {
                if (document.activeElement === panel) {
                  document.getElementById(id)?.focus({ preventScroll: true });
                }
              });
            }}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => {
              if (event.target === document.getElementById(id))
                event.preventDefault();
            }}
          >
            <div
              role="listbox"
              id={listId}
              aria-labelledby={props['aria-labelledby']}
              aria-label={props['aria-label'] ?? 'Options'}
            >
              {matches.map((item, index) => (
                <div
                  key={item.value}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={item === selected}
                  aria-disabled={item.disabled}
                  data-highlighted={item === active || undefined}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => select(item)}
                >
                  {item.label}
                </div>
              ))}
            </div>
            {!matches.length && <div role="status">No results</div>}
          </Content>
        </Portal>
      </Popover>
    );
  }
);
Combobox.displayName = 'Combobox';
