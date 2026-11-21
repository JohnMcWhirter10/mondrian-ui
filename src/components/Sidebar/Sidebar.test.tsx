import { render, screen, fireEvent } from '@testing-library/react';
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
