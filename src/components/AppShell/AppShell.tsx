'use client';

import { useEffect, useRef, useState } from 'react';
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from '../Drawer';
import { SkipLink } from '../SkipLink';
import type { AppShellProps } from './AppShell.types';
import './AppShell.css';

/**
 * One page shell. CSS switches navigation without remounting main. Give the
 * rail and tablet content distinct IDs because both stay mounted.
 * Use DrawerClose asChild inside mobileNav for actions that dismiss the menu.
 */
export function AppShell({
  mainId, header, rail, tabletNav, mobileNav, onMobileCloseAutoFocus, menuLabel = 'Menu', skipLabel, children,
}: AppShellProps) {
  const tabletQuery = '(min-width: 48rem)';
  const main = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const closedByResize = useRef(false);

  // CSS can hide the focused branch. Ignore normal focus transfers and portalled children.
  function recoverNavigationFocus({ currentTarget, target, relatedTarget }: React.FocusEvent<HTMLDivElement>) {
    if (relatedTarget instanceof Element || !currentTarget.contains(target)) return;
    if (getComputedStyle(currentTarget).display === 'none') {
      main.current?.focus();
    }
  }

  // A portalled Drawer is outside the mobile trigger's CSS visibility scope.
  useEffect(() => {
    if (!open) return;
    const tablet = window.matchMedia(tabletQuery);
    const closeIfWide = () => {
      if (tablet.matches) {
        closedByResize.current = true;
        setOpen(false);
      }
    };
    tablet.addEventListener('change', closeIfWide);
    closeIfWide();
    return () => tablet.removeEventListener('change', closeIfWide);
  }, [open]);

  return (
    <div className="mondrian-app-shell">
      <SkipLink href={`#${mainId}`}>{skipLabel}</SkipLink>
      <div className="mondrian-app-shell-rail" onBlur={recoverNavigationFocus}>{rail}</div>
      <div className="mondrian-app-shell-page">
        <header className="mondrian-app-shell-header">
          {header}
          <div className="mondrian-app-shell-mobile" onBlur={recoverNavigationFocus}>
            <Drawer open={open} onOpenChange={setOpen}>
              <DrawerTrigger>{menuLabel}</DrawerTrigger>
              <DrawerContent side="left" aria-describedby={undefined}
                onCloseAutoFocus={(event) => {
                  // The viewport can widen after listener cleanup but before Radix restores focus.
                  if (!closedByResize.current && !window.matchMedia(tabletQuery).matches) {
                    return onMobileCloseAutoFocus?.(event);
                  }
                  closedByResize.current = false;
                  event.preventDefault();
                  main.current?.focus();
                }}>
                <DrawerTitle>{menuLabel}</DrawerTitle>
                {mobileNav}
              </DrawerContent>
            </Drawer>
          </div>
        </header>
        <div className="mondrian-app-shell-tablet" onBlur={recoverNavigationFocus}>{tabletNav}</div>
        <main ref={main} id={mainId} tabIndex={-1} className="mondrian-app-shell-main">
          {children}
        </main>
      </div>
    </div>
  );
}
