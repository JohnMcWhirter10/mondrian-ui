import * as React from 'react';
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
      <div style={{ height: 560, display: 'flex' }}>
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
