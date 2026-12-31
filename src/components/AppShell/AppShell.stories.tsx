import { useCallback, useId, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from './AppShell';
import './AppShell.stories.css';
import { DrawerClose } from '../Drawer';
import { Link } from '../Link';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '../NavigationMenu';
import { Sidebar, SidebarContent, SidebarHeader, SidebarItem, SidebarToggle } from '../Sidebar';
import { Heading, Text } from '../Typography';

const meta: Meta<typeof AppShell> = {
  title: 'Layout/AppShell',
  component: AppShell,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component:
      'Supply a desktop rail, tablet navigation and mobile content. AppShell owns the Drawer. At 48rem the bar replaces the mobile trigger; at 64rem the sticky rail replaces the bar. The skip link and main landmark stay mounted.'
    } },
  },
};
export default meta;
type Story = StoryObj<typeof AppShell>;

const sections = [
  ['Prints', 'A series of screen prints exploring the balance between ink and paper.'],
  ['Exhibitions', 'Gallery installations and wayfinding for the annual print fair.'],
  ['Studio', 'Meet the designers and printers behind the collection.'],
];

function Portfolio() {
  const id = useId();
  const destination = useRef<HTMLElement | null>(null);
  const resetDestinationOnMount = useCallback((nav: HTMLElement | null) => {
    // Widening can skip close autofocus, leaving a destination from the previous opening.
    if (nav) destination.current = null;
  }, []);
  const links = sections.map(([name], index) => (
    <SidebarItem key={name} asChild icon={`0${index + 1}`}>
      <a href={`#${id}-${name}`}>{name}</a>
    </SidebarItem>
  ));
  return (
    <AppShell
      mainId={`${id}-main`}
      header={<strong className="mondrian-studio-title">Studio archive</strong>}
      rail={
        <Sidebar aria-label="Studio sections">
          <SidebarHeader data-studio-rail=""><SidebarToggle /></SidebarHeader>
          <SidebarContent><nav aria-label="Sections">{links}</nav></SidebarContent>
        </Sidebar>
      }
      tabletNav={
        <NavigationMenu aria-label="Sections">
          <NavigationMenuList>
            {sections.map(([name]) => (
              <NavigationMenuItem key={name}>
                <NavigationMenuLink href={`#${id}-${name}`}>{name}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      }
      onMobileCloseAutoFocus={(event) => {
        if (!destination.current) return;
        event.preventDefault();
        destination.current.focus();
        destination.current = null;
      }}
      mobileNav={
        <nav ref={resetDestinationOnMount} aria-label="Sections">
          <Sidebar width="full">
            {links.map((link, index) => (
              <DrawerClose key={link.key} asChild onClick={() => {
                destination.current = document.getElementById(`${id}-${sections[index][0]}`);
              }}>
                {link}
              </DrawerClose>
            ))}
          </Sidebar>
        </nav>
      }
    >
      <Heading level={1} size="display" rule={false}>Selected work</Heading>
      <Link href={`#${id}-Prints`}>View prints</Link>
      {sections.map(([name, text], index) => (
        <section key={name} id={`${id}-${name}`} tabIndex={-1} style={{ minHeight: '50vh', paddingTop: 24 }}>
          <Heading level={2} index={`0${index + 1}`}>{name}</Heading>
          <Text size="medium">{text}</Text>
        </section>
      ))}
    </AppShell>
  );
}

export const Default: Story = { render: () => <Portfolio /> };
export const Dark: Story = { ...Default, globals: { mode: 'dark' } };
