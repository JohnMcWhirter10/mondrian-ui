import * as React from 'react';
import { DarkModeToggle } from '../DarkModeToggle';
import { Link } from '../Link';
import type { Meta, StoryObj } from '@storybook/react-vite';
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

const Glyph = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d={d} stroke="currentColor" strokeWidth="2" />
  </svg>
);

const meta: Meta<typeof Sidebar> = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['blue', 'red', 'yellow', 'green', 'neutral'],
      description: 'Plane colour of the active item. Green means success only.',
    },
    collapsed: { control: 'boolean' },
    width: {
      control: 'inline-radio',
      options: ['auto', 'icon', 'full'],
      description:
        'auto: user can collapse. icon: always the icon strip. full: always icon plus name.',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ height: 'min(560px, 100dvh)', display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

const Template = (args: React.ComponentProps<typeof Sidebar>) => (
  <Sidebar aria-label="Main" {...args}>
    <SidebarHeader>
      <strong>Mondrian</strong>
      <SidebarToggle />
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup label="Workspace">
        <SidebarItem icon={<Glyph d="M3 3h14v14H3z" />} active>
          Overview
        </SidebarItem>
        <SidebarSub
          label="Projects"
          icon={<Glyph d="M2 4h16M2 10h16M2 16h16" />}
        >
          <SidebarItem>Alpha</SidebarItem>
          <SidebarItem>Beta with a rather long name that truncates</SidebarItem>
          <SidebarItem disabled>Gamma</SidebarItem>
        </SidebarSub>
        <SidebarItem icon={<Glyph d="M3 3h6v14H3zM11 3h6v6h-6z" />} disabled>
          Archive
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Account">
        <SidebarItem icon={<Glyph d="M3 10h14M3 3h14v14H3z" />}>
          Settings
        </SidebarItem>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>Signed in</SidebarFooter>
  </Sidebar>
);

export const Default: Story = { render: (args) => <Template {...args} /> };

/** Use named icon links in action sections. Put the toggle first so collapsing
 * keeps focus on it and the next Tab reaches Home. Text sections stay the default. */
export const Actions: Story = {
  render: (args) => (
    <Sidebar aria-label="Portfolio" {...args}>
      <SidebarHeader layout="actions">
        <SidebarToggle />
        <Link href="#home" aria-label="Home">
          <Glyph d="M2 2h16v16H2zM8 2v16M8 12h10" />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {['About', 'Work', 'Skills', 'Experience', 'Education', 'Awards', 'Writing', 'Contact'].map(
          (section, index) => (
            <SidebarItem key={section} asChild icon={<strong>{index + 1}</strong>}>
              <a href={`#${section.toLowerCase()}`}>{section}</a>
            </SidebarItem>
          )
        )}
      </SidebarContent>
      <SidebarFooter layout="actions">
        <Link href="data:text/plain,Portfolio" download="portfolio.txt" aria-label="Download">
          <Glyph d="M10 2v10M6 9v3h8V9M2 13v5h16v-5" />
        </Link>
        <DarkModeToggle iconOnly aria-label="Dark mode" />
      </SidebarFooter>
    </Sidebar>
  ),
};

export const SectionLink: Story = {
  render: () => (
    <Sidebar aria-label="Sections">
      <SidebarHeader><SidebarToggle /></SidebarHeader>
      <SidebarContent>
        <SidebarItem asChild active icon={<Glyph d="M3 3h14v14H3z" />}>
          <a href="#about" aria-current="location">About</a>
        </SidebarItem>
      </SidebarContent>
    </Sidebar>
  ),
};

export const Collapsed: Story = {
  args: { defaultCollapsed: true },
  render: (args) => <Template {...args} />,
};

export const IconWidth: Story = {
  args: { width: 'icon' },
  render: (args) => <Template {...args} />,
};

export const FullWidth: Story = {
  args: { width: 'full' },
  render: (args) => <Template {...args} />,
};

export const Themes: Story = {
  parameters: { layout: 'padded' },
  decorators: [],
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {(['blue', 'red', 'yellow', 'green', 'neutral'] as const).map((theme) => (
        <div key={theme} style={{ height: 420, display: 'flex' }}>
          <Template theme={theme} />
        </div>
      ))}
    </div>
  ),
};

export const Dark: Story = {
  globals: { mode: 'dark' },
  render: (args) => <Template {...args} />,
};
