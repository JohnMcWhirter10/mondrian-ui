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
  },
  decorators: [
    (Story) => (
      <div style={{ height: 480, display: 'flex' }}>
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
        <SidebarItem icon={<Glyph d="M2 10h16M10 2v16" />} active>
          Overview
        </SidebarItem>
        <SidebarItem icon={<Glyph d="M2 4h16M2 10h16M2 16h16" />}>
          Projects
        </SidebarItem>
        <SidebarItem icon={<Glyph d="M4 4l12 12M16 4L4 16" />} disabled>
          Archive
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Account">
        <SidebarItem icon={<Glyph d="M2 18L10 2l8 16z" />}>
          Settings
        </SidebarItem>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>Signed in</SidebarFooter>
  </Sidebar>
);

export const Default: Story = { render: (args) => <Template {...args} /> };

export const Collapsed: Story = {
  args: { defaultCollapsed: true },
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
