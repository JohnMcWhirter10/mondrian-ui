import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from './Box';

const meta: Meta<typeof Box> = {
  title: 'Layout/Box',
  component: Box,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500, marginInline: 'auto' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: 'select',
      options: ['blue', 'neutral', 'yellow', 'green', 'red'],
      description: 'The visual style variant of the box',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'md', 'lg', 'xl'],
      description: 'Controls the padding of the box',
    },
    fullWidth: {
      control: 'boolean',
      description: 'When true, the box takes up 100% of the container width',
    },
    flex: {
      control: 'boolean',
      description: 'When true, the box is displayed as a flex container',
    },
    noBorder: {
      control: 'boolean',
      description: 'When true, the box does not have a border',
    },
    asChild: {
      control: 'boolean',
      description:
        'When true, renders the children with props forwarded through Radix Slot',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Box>;

export const Default: Story = {
  args: {
    children:
      'This is a box component following Mondrian neoplasticism principles',
    variant: 'blue',
    size: 'default',
  },
};

export const Yellow: Story = {
  args: {
    children: 'Yellow accent box',
    variant: 'yellow',
    size: 'default',
  },
};

export const Green: Story = {
  args: {
    children: 'Green box',
    variant: 'green',
    size: 'default',
  },
};

export const Red: Story = {
  args: {
    children: 'Red box',
    variant: 'red',
    size: 'default',
  },
};

export const Small: Story = {
  args: {
    children: 'Small box',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    children: 'Large box',
    size: 'lg',
  },
};

export const NoBorder: Story = {
  args: {
    children: 'Box without border',
    noBorder: true,
  },
};

export const FlexContainer: Story = {
  args: {
    children: (
      <>
        <div
          style={{
            padding: '10px',
            backgroundColor: 'var(--mondrian-red)',
            color: 'var(--mondrian-white)',
          }}
        >
          Item 1
        </div>
        <div
          style={{
            padding: '10px',
            backgroundColor: 'var(--mondrian-blue)',
            color: 'var(--mondrian-white)',
          }}
        >
          Item 2
        </div>
        <div
          style={{
            padding: '10px',
            backgroundColor: 'var(--mondrian-yellow)',
            color: 'var(--mondrian-black)',
          }}
        >
          Item 3
        </div>
      </>
    ),
    flex: true,
  },
};

export const FullWidth: Story = {
  args: {
    children: 'This box takes up the full width of its container',
    fullWidth: true,
  },
};

export const Themes: Story = {
  render: () => (
    <div
      style={{ display: 'grid', gap: '28px', padding: '16px 24px 24px 8px' }}
    >
      {(['neutral', 'blue', 'red', 'yellow'] as const).map((theme) => (
        <Box key={theme} theme={theme}>
          Cap theme: {theme}
        </Box>
      ))}
    </div>
  ),
};

export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
