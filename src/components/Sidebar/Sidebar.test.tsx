import userEvent from '@testing-library/user-event';
import { Drawer, DrawerContent, DrawerTitle } from '../Drawer';
import * as fs from 'fs';
import * as path from 'path';
import { render, screen, fireEvent, act } from '@testing-library/react';
import {
  PLANE_THEMES_WITH_GREEN,
  itAppliesThemeClasses,
  itForwardsRef,
  itPassesThroughAttributes,
} from '../../test-utils';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarItem,
  SidebarToggle,
  SidebarSub,
} from './Sidebar';

const renderSidebar = (props: React.ComponentProps<typeof Sidebar> = {}) =>
  render(
    <Sidebar aria-label="Main" {...props}>
      <SidebarHeader>
        <SidebarToggle />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup label="Pages">
          <SidebarItem icon={<svg />} active>
            Home
          </SidebarItem>
          <SidebarItem icon={<svg />}>Settings</SidebarItem>
          <SidebarItem disabled>Billing</SidebarItem>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>Footer</SidebarFooter>
    </Sidebar>
  );

describe('Sidebar', () => {
  it('leaves drawer dismissal to the host when a filled anchor is activated', async () => {
    const user = userEvent.setup();
    render(
      <Drawer defaultOpen>
        <DrawerContent aria-describedby={undefined}>
          <DrawerTitle>Sections</DrawerTitle>
          <Sidebar width="full">
            <SidebarItem asChild variant="filled">
              <a href="#work">Work</a>
            </SidebarItem>
          </Sidebar>
        </DrawerContent>
      </Drawer>
    );
    await user.click(screen.getByRole('link', { name: 'Work' }));
    expect(screen.getByRole('dialog')).toBeVisible();
  });

  it('keeps the native section and accessible name on a filled link', () => {
    render(
      <Sidebar defaultCollapsed>
        <SidebarItem asChild active variant="filled" icon="02">
          <a href="#work" aria-current="location">Work</a>
        </SidebarItem>
      </Sidebar>
    );
    const link = screen.getByRole('link', { name: 'Work', current: 'location' });
    expect(link).toHaveAttribute('href', '#work');
    expect(link).toHaveAttribute('data-variant', 'filled');
    expect(link).toHaveAttribute('data-active');
  });

  it('keeps the toggle focused and action links reachable after collapse', async () => {
    const user = userEvent.setup();
    render(
      <Sidebar>
        <SidebarHeader layout="actions">
          <SidebarToggle />
          <a href="/">Home</a>
        </SidebarHeader>
        <SidebarFooter layout="actions">
          <a href="/cv.pdf" download>Download</a>
        </SidebarFooter>
      </Sidebar>
    );
    await user.tab();
    const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
    await user.keyboard('{Enter}');
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    for (const name of ['Home', 'Download']) {
      await user.tab();
      const link = screen.getByRole('link', { name });
      expect(link).toHaveFocus();
      expect(link.parentElement).toHaveAttribute('data-layout', 'actions');
    }
  });

  it('renders an aside landmark with expanded state by default', () => {
    renderSidebar();
    const aside = screen.getByRole('complementary', { name: 'Main' });
    expect(aside).toHaveClass('mondrian-sidebar');
    expect(aside).not.toHaveClass('mondrian-sidebar-collapsed');
  });

  it('toggle is a labelled button that reflects state', () => {
    renderSidebar();
    const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(toggle);
    const expand = screen.getByRole('button', { name: 'Expand sidebar' });
    expect(expand).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('complementary')).toHaveClass(
      'mondrian-sidebar-collapsed'
    );
  });

  it.each([undefined, 'navigation'])(
    'targets the sidebar in both states (id: %s)',
    (id) => {
      renderSidebar({ id });
      const aside = screen.getByRole('complementary');
      const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
      const target = aside.id;
      expect(target).toBeTruthy();
      expect(toggle).toHaveAttribute('aria-controls', target);
      fireEvent.click(toggle);
      expect(toggle).toHaveAttribute('aria-controls', target);
      expect(document.getElementById(target)).toBe(aside);
    }
  );

  it('keeps item labels in the DOM when collapsed', () => {
    renderSidebar({ defaultCollapsed: true });
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
  });

  it('supports controlled collapsed and reports changes', () => {
    const onCollapsedChange = jest.fn();
    renderSidebar({ collapsed: false, onCollapsedChange });
    fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    // Controlled: stays expanded until the parent changes the prop.
    expect(screen.getByRole('complementary')).not.toHaveClass(
      'mondrian-sidebar-collapsed'
    );
  });

  it('allows custom toggle labels', () => {
    render(
      <Sidebar>
        <SidebarToggle collapseLabel="Shrink" expandLabel="Grow" />
      </Sidebar>
    );
    expect(screen.getByRole('button', { name: 'Shrink' })).toBeInTheDocument();
  });

  it('marks the active item with aria-current and data-active', () => {
    renderSidebar();
    const home = screen.getByRole('button', { name: 'Home' });
    expect(home).toHaveAttribute('aria-current', 'page');
    expect(home).toHaveAttribute('data-active');
    expect(
      screen.getByRole('button', { name: 'Settings' })
    ).not.toHaveAttribute('aria-current');
  });

  it('hides item icons from assistive tech', () => {
    renderSidebar();
    const icon = screen
      .getByRole('button', { name: 'Home' })
      .querySelector('.mondrian-sidebar-item-icon');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('disables an item', () => {
    renderSidebar();
    expect(screen.getByRole('button', { name: 'Billing' })).toBeDisabled();
  });

  it('labels a group', () => {
    renderSidebar();
    expect(screen.getByRole('group', { name: 'Pages' })).toBeInTheDocument();
  });

  it('renders an item as a link with asChild', () => {
    render(
      <Sidebar>
        <SidebarItem asChild active>
          <a href="/home">Home link</a>
        </SidebarItem>
      </Sidebar>
    );
    const link = screen.getByRole('link', { name: 'Home link' });
    expect(link).toHaveClass('mondrian-sidebar-item');
    expect(link).toHaveAttribute('aria-current', 'page');
  });

  it('keeps a slotted link named, labelled and actionable in the icon rail', () => {
    const onClick = jest.fn();
    const ref = { current: null };
    render(
      <Sidebar width="icon">
        <SidebarItem asChild active icon="1">
          <a href="#about" onClick={onClick} ref={ref}>About</a>
        </SidebarItem>
        <SidebarItem asChild>
          <a href="#projects" title="View projects">Projects</a>
        </SidebarItem>
      </Sidebar>
    );
    const link = screen.getByRole('link', { name: 'About' });
    expect(screen.getByText('About')).toHaveClass('mondrian-sidebar-item-label');
    expect(screen.getByText('1')).toHaveAttribute('aria-hidden', 'true');
    expect(link).toHaveAttribute('title', 'About');
    expect(link).toHaveAttribute('href', '#about');
    expect(link).toHaveAttribute('aria-current', 'page');
    expect(ref.current).toBe(link);
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('title', 'View projects');
  });

  describe('width', () => {
    it('icon width is always collapsed and has no toggle', () => {
      renderSidebar({ width: 'icon', collapsed: false });
      expect(screen.getByRole('complementary')).toHaveClass(
        'mondrian-sidebar-collapsed'
      );
      expect(screen.queryByRole('button', { name: /sidebar/i })).toBeNull();
    });

    it('full width is never collapsed and has no toggle', () => {
      renderSidebar({ width: 'full', defaultCollapsed: true });
      expect(screen.getByRole('complementary')).not.toHaveClass(
        'mondrian-sidebar-collapsed'
      );
      expect(screen.queryByRole('button', { name: /sidebar/i })).toBeNull();
    });

    it('auto starts collapsed with defaultCollapsed', () => {
      renderSidebar({ defaultCollapsed: true });
      expect(screen.getByRole('complementary')).toHaveClass(
        'mondrian-sidebar-collapsed'
      );
      expect(
        screen.getByRole('button', { name: 'Expand sidebar' })
      ).toBeInTheDocument();
    });
  });

  describe('SidebarSub', () => {
    const renderSub = (props = {}) =>
      render(
        <Sidebar aria-label="Main">
          <SidebarSub label="Projects" {...props}>
            <SidebarItem>Alpha</SidebarItem>
            <SidebarItem>Beta</SidebarItem>
          </SidebarSub>
        </Sidebar>
      );

    it('is closed until hovered, then fans out the children', () => {
      renderSub();
      const parent = screen.getByRole('button', { name: 'Projects' });
      expect(parent).not.toHaveAttribute('aria-haspopup');
      expect(parent).toHaveAttribute('aria-expanded', 'false');
      expect(screen.queryByText('Alpha')).toBeNull();
      fireEvent.pointerEnter(parent.parentElement as HTMLElement);
      expect(
        screen.getByRole('group', { name: 'Projects' })
      ).toBeInTheDocument();
      expect(screen.getByText('Alpha')).toBeInTheDocument();
      expect(parent).toHaveAttribute('aria-expanded', 'true');
      const panel = screen.getByRole('group', { name: 'Projects' });
      expect(parent).toHaveAttribute('aria-controls', panel.id);
      expect(panel).toHaveAttribute('data-side', 'right');
    });

    it('keeps a flipped panel inside the viewport on repeated opens', () => {
      renderSub();
      const row = screen.getByRole('button', { name: 'Projects' });
      const side = row.closest('aside') as HTMLElement;
      side.getBoundingClientRect = () =>
        ({ left: 500, right: window.innerWidth }) as DOMRect;
      fireEvent.click(row);
      const panel = screen.getByRole('group', { name: 'Projects' });
      expect(panel).toHaveAttribute('data-side', 'left');
      expect(panel.style.left).toBe('500px');
      fireEvent.click(row);
      expect(panel.style.left).toBe('500px');
    });

    it('closes shortly after the pointer leaves', () => {
      jest.useFakeTimers();
      renderSub();
      const wrap = screen.getByRole('button', { name: 'Projects' })
        .parentElement as HTMLElement;
      fireEvent.pointerEnter(wrap);
      fireEvent.pointerLeave(wrap);
      expect(screen.getByText('Alpha')).toBeInTheDocument();
      act(() => {
        jest.advanceTimersByTime(200);
      });
      expect(screen.queryByText('Alpha')).toBeNull();
      jest.useRealTimers();
    });

    it('keeps keyboard focus when the pointer leaves', () => {
      jest.useFakeTimers();
      try {
        renderSub();
        const row = screen.getByRole('button', { name: 'Projects' });
        row.focus();
        fireEvent.keyDown(row, { key: 'ArrowRight' });
        fireEvent.pointerLeave(row);
        act(() => jest.advanceTimersByTime(200));
        expect(screen.getByRole('button', { name: 'Alpha' })).toHaveFocus();
      } finally {
        jest.useRealTimers();
      }
    });

    it('opens with ArrowRight and closes with Escape, returning focus', () => {
      renderSub();
      const parent = screen.getByRole('button', { name: 'Projects' });
      parent.focus();
      fireEvent.keyDown(parent, { key: 'ArrowRight' });
      const panel = screen.getByRole('group', { name: 'Projects' });
      fireEvent.keyDown(panel, { key: 'Escape' });
      expect(screen.queryByText('Alpha')).toBeNull();
      expect(parent).toHaveFocus();
    });

    it('opens on click for touch', () => {
      renderSub();
      fireEvent.click(screen.getByRole('button', { name: 'Projects' }));
      expect(screen.getByText('Beta')).toBeInTheDocument();
    });

    it('keeps rows in one layout so the width animation stays whole', () => {
      const css = fs.readFileSync(path.join(__dirname, 'Sidebar.css'), 'utf8');
      // The collapsed class may only change the width, never row layout.
      const code = css.replace(/\/\*[\s\S]*?\*\//g, '');
      const collapsedRules = [
        ...code.matchAll(/\.mondrian-sidebar-collapsed[^{]*\{([^}]*)\}/g),
      ].map((m) => m[1]);
      expect(collapsedRules.length).toBeGreaterThan(0);
      collapsedRules.forEach((body) => {
        expect(body).not.toMatch(
          /justify-content|flex-direction|display:\s*none|clip/
        );
      });
    });

    it.each(['scroll', 'resize'])(
      'returns panel focus to its row on %s',
      (event) => {
        renderSub();
        const row = screen.getByRole('button', { name: 'Projects' });
        fireEvent.click(row);
        screen.getByRole('button', { name: 'Alpha' }).focus();
        fireEvent(window, new Event(event));
        expect(screen.queryByText('Alpha')).toBeNull();
        expect(row).toHaveFocus();
      }
    );

    it('closes when the page scrolls', () => {
      renderSub();
      fireEvent.click(screen.getByRole('button', { name: 'Projects' }));
      expect(screen.getByText('Alpha')).toBeInTheDocument();
      act(() => {
        window.dispatchEvent(new Event('scroll'));
      });
      expect(screen.queryByText('Alpha')).toBeNull();
    });

    it.each(['Escape', 'ArrowLeft'])(
      '%s closes only the innermost open panel',
      (key) => {
        render(
          <Sidebar aria-label="Main">
            <SidebarSub label="Projects">
              <SidebarSub label="Archive">
                <SidebarItem>Old</SidebarItem>
              </SidebarSub>
            </SidebarSub>
          </Sidebar>
        );
        fireEvent.click(screen.getByRole('button', { name: 'Projects' }));
        const archive = screen.getByRole('button', { name: 'Archive' });
        fireEvent.click(archive);
        const old = screen.getByRole('button', { name: 'Old' });
        old.focus();
        fireEvent.keyDown(old, { key });
        expect(old).not.toBeInTheDocument();
        expect(archive).toHaveFocus();

        fireEvent.click(archive);
        fireEvent.keyDown(archive, { key });
        expect(archive).toHaveAttribute('aria-expanded', 'false');
        expect(archive).toHaveFocus();
      }
    );

    it('does not open when disabled', () => {
      renderSub({ disabled: true });
      const parent = screen.getByRole('button', { name: 'Projects' });
      fireEvent.pointerEnter(parent.parentElement as HTMLElement);
      expect(screen.queryByText('Alpha')).toBeNull();
    });
  });

  itForwardsRef<HTMLElement>({
    render: (ref) => <Sidebar ref={ref} />,
    tagName: 'ASIDE',
    className: 'mondrian-sidebar',
  });

  itPassesThroughAttributes({
    render: (props) => <Sidebar {...props} />,
  });

  itAppliesThemeClasses({
    themes: PLANE_THEMES_WITH_GREEN,
    defaultTheme: 'blue',
    render: (theme) => <Sidebar theme={theme} />,
    classFor: (theme) => theme,
  });
});
