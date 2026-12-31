import type { ReactNode } from 'react';

export interface AppShellProps {
  /** Unique ID of the main landmark and destination of the skip link. */
  mainId: string;
  header: ReactNode;
  /** Desktop Sidebar, including its own aside landmark. */
  rail: ReactNode;
  /** Typically a NavigationMenu. */
  tabletNav: ReactNode;
  /** Contents of the built-in Drawer, not another Drawer. */
  mobileNav: ReactNode;
  /**
   * Runs on ordinary dismissal, including Escape. Only call event.preventDefault()
   * and move focus when navigation has a destination; otherwise focus returns to Menu.
   * A breakpoint close skips this callback and focuses main.
   */
  onMobileCloseAutoFocus?: (event: Event) => void;
  menuLabel?: string;
  skipLabel?: string;
  children: ReactNode;
}
