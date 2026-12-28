import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
} from './Menubar';

const meta: Meta<typeof Menubar> = {
  title: 'Navigation/Menubar',
  component: Menubar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A persistent horizontal application menu built on `@radix-ui/react-menubar`. Triggers sit on one heavy black rule and the open trigger fills with the plane colour and is underlined. Menus reuse the `DropdownMenu` item styles. Left and right arrows move across menus, up and down move within one.',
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
type Story = StoryObj<typeof Menubar>;

export const Basic: Story = {
  render: (args) => (
    <div style={{ width: 'min(420px, calc(100vw - 32px))', minHeight: 260 }}>
      <Menubar aria-label="Application" {...args}>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New window</MenubarItem>
            <MenubarItem disabled>Share</MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>Export</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>PDF</MenubarItem>
                <MenubarItem>PNG</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem>Print</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo</MenubarItem>
            <MenubarItem>Redo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked>
              Always show toolbar
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarRadioGroup value="large">
              <MenubarRadioItem value="small">Small</MenubarRadioItem>
              <MenubarRadioItem value="large">Large</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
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
        <Menubar key={theme} theme={theme} aria-label={`${theme} menu`}>
          <MenubarMenu>
            <MenubarTrigger>{theme}</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New file</MenubarItem>
              <MenubarItem>Open</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      ))}
    </div>
  ),
};
