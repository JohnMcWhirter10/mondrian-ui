import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from './Toggle';
import { Label } from '../Label/Label';

// Define the component metadata for Storybook
const meta: Meta<typeof Toggle> = {
  title: 'Forms/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
          The Toggle component is a switch that allows users to toggle between two states.
          It follows Mondrian's neoplasticism principles with rectangular shapes and primary colors.
          Note: To maintain single responsibility, Labels should be added separately using the Label component.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['blue', 'neutral', 'red', 'green', 'yellow'],
      description:
        'The theme color for the toggle. Green is for success only (saved, completed).',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'The size of the toggle',
    },
    id: {
      control: 'text',
      description: 'The ID for the toggle, used for accessibility with labels',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

// Standalone Toggle
export const Default: Story = {
  args: {
    id: 'default-toggle',
    'aria-label': 'Enable notifications',
  },
};

// Toggle with Label example (render function needed to compose components)
export const WithLabelRight: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <Toggle {...args} id="toggle-with-label-right" />
      <Label htmlFor="toggle-with-label-right" theme={args.theme}>
        Toggle Label (Right)
      </Label>
    </div>
  ),
  args: {
    theme: 'blue',
  },
};

export const WithLabelLeft: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <Label htmlFor="toggle-with-label-left" theme={args.theme}>
        Toggle Label (Left)
      </Label>
      <Toggle {...args} id="toggle-with-label-left" />
    </div>
  ),
  args: {
    theme: 'blue',
  },
};

export const WithLabelTop: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        alignItems: 'flex-start',
      }}
    >
      <Label htmlFor="toggle-with-label-top" theme={args.theme}>
        Toggle Label (Top)
      </Label>
      <Toggle {...args} id="toggle-with-label-top" />
    </div>
  ),
  args: {
    theme: 'blue',
  },
};

// Different themes
export const Blue: Story = {
  args: {
    theme: 'blue',
    id: 'blue-toggle',
    'aria-label': 'Enable notifications',
    defaultChecked: true,
  },
};

export const Neutral: Story = {
  args: {
    theme: 'neutral',
    id: 'neutral-toggle',
    'aria-label': 'Enable notifications',
    defaultChecked: true,
  },
};

export const Red: Story = {
  args: {
    theme: 'red',
    id: 'red-toggle',
    'aria-label': 'Enable notifications',
    defaultChecked: true,
  },
};

export const Green: Story = {
  name: 'Green (success)',
  args: {
    theme: 'green',
    id: 'green-toggle',
    'aria-label': 'Enable notifications',
    defaultChecked: true,
  },
};

export const Yellow: Story = {
  args: {
    theme: 'yellow',
    id: 'yellow-toggle',
    'aria-label': 'Enable notifications',
    defaultChecked: true,
  },
};

// Different sizes
export const Small: Story = {
  args: {
    size: 'sm',
    id: 'small-toggle',
    'aria-label': 'Enable notifications',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    id: 'large-toggle',
    'aria-label': 'Enable notifications',
  },
};

// Disabled toggle
export const Disabled: Story = {
  args: {
    disabled: true,
    id: 'disabled-toggle',
    'aria-label': 'Enable notifications',
  },
};

const allThemes = ['blue', 'neutral', 'red', 'yellow', 'green'] as const;

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      {allThemes.map((theme) => (
        <div key={theme} style={{ display: 'flex', gap: '12px' }}>
          <Toggle theme={theme} aria-label={`${theme} off`} />
          <Toggle theme={theme} defaultChecked aria-label={`${theme} on`} />
        </div>
      ))}
    </div>
  ),
};

export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
