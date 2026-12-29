import { useEffect, useRef, useState } from 'react';
import { Sidebar, SidebarHeader, SidebarItem, SidebarToggle } from '../Sidebar';
import { Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerClose } from '../Drawer';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from './NavigationMenu';

const meta: Meta<typeof NavigationMenu> = {
  title: 'Navigation/NavigationMenu',
  component: NavigationMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A site navigation bar built on `@radix-ui/react-navigation-menu`. Triggers share a thin frame and open rectangular panels beneath it. Panels slide by transform, never fade, and not at all under reduced motion. Arrow keys, Home, End and focus handling come from Radix. The open trigger and current link have a theme edge and underline.',
      },
    },
  },
  argTypes: {
    theme: {
      control: 'select',
      options: ['blue', 'red', 'yellow', 'green', 'neutral'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof NavigationMenu>;

const Links = ({ items }: { items: string[] }) => (
  <div style={{ display: 'grid', gap: 4, minWidth: 220 }}>
    {items.map((i) => (
      <NavigationMenuLink key={i} href={`#${i.toLowerCase()}`}>
        {i}
      </NavigationMenuLink>
    ))}
  </div>
);

const sections = ['About', 'Work', 'Skills', 'Education', 'Writing', 'Contact'].map(
  (label, index) => ({ label, id: label.toLowerCase(), number: `0${index + 1}` })
);

// The host owns the current section. Native anchors handle scrolling and history.
function SectionLinks({ theme }: React.ComponentProps<typeof NavigationMenu>) {
  const [hash, setHash] = useState(window.location.hash);
  const destination = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const current = hash.slice(1) || sections[0].id;
  const rows = (drawer: boolean) => sections.map(({ id, number, label }) => {
    const active = current === id;
    const row = (
      <SidebarItem key={id} asChild variant="filled" active={active} icon={number}>
        <a href={`#${id}`} aria-current={active ? 'location' : undefined}>{label}</a>
      </SidebarItem>
    );
    return drawer ? (
      <DrawerClose key={id} asChild onClick={() => { destination.current = document.getElementById(id); }}>
        {row}
      </DrawerClose>
    ) : row;
  });

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <NavigationMenu theme={theme} aria-label="Section bar">
        <NavigationMenuList>
          {sections.map(({ id, number, label }) => (
            <NavigationMenuItem key={id}>
              <NavigationMenuLink href={`#${id}`} variant="filled" active={current === id}
                aria-current={current === id ? 'location' : undefined}>
                <span aria-hidden="true">{number}</span> {label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <Drawer>
        <DrawerTrigger>Browse sections</DrawerTrigger>
        <DrawerContent aria-describedby={undefined} onCloseAutoFocus={(event) => {
          if (!destination.current) return;
          event.preventDefault();
          destination.current.focus();
          destination.current = null;
        }}>
          <DrawerTitle>Sections</DrawerTitle>
          <nav aria-label="Drawer sections">
            <Sidebar theme={theme} width="full">{rows(true)}</Sidebar>
          </nav>
        </DrawerContent>
      </Drawer>
      <Sidebar theme={theme} aria-label="Section rail">
        <SidebarHeader><SidebarToggle /></SidebarHeader>
        {rows(false)}
      </Sidebar>
      {sections.map(({ id, label }) => (
        <h2 key={id} id={id} tabIndex={-1}>{label}</h2>
      ))}
    </div>
  );
}

/**
 * `variant="filled"` changes presentation only. The host supplies `active` and
 * `aria-current="location"`; native anchors handle fragments and browser history.
 * This example wraps drawer links in `DrawerClose` and uses `onCloseAutoFocus`
 * to focus a `tabIndex={-1}` heading after selection. Plain links do neither.
 * Escape keeps the drawer’s default focus return to its trigger.
 */
export const NumberedSections: Story = { render: (args) => <SectionLinks {...args} /> };

export const Basic: Story = {
  render: (args) => (
    <div style={{ minHeight: 260 }}>
      <NavigationMenu aria-label="Main" {...args}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <Links items={['Alpha', 'Beta', 'Gamma']} />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Company</NavigationMenuTrigger>
            <NavigationMenuContent>
              <Links items={['About', 'Careers']} />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#docs" active>
              Docs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  ),
};

export const Red: Story = { ...Basic, args: { theme: 'red' } };

export const Dark: Story = {
  ...Basic,
  globals: { mode: 'dark' },
};

export const Default: Story = { ...Basic };

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {(['blue', 'red', 'yellow', 'neutral'] as const).map((theme) => (
        <NavigationMenu
          key={theme}
          theme={theme}
          aria-label={`${theme} navigation`}
        >
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink href={`#${theme}`} active>
                {theme}
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      ))}
    </div>
  ),
};
