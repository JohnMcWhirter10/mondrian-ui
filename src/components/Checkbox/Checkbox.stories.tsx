import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { Label } from '../Label/Label';

// Define the component metadata for Storybook
const meta: Meta<typeof Checkbox> = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
          The Checkbox component follows Mondrian's neoplasticism principles with rectangular shapes and primary colors.
          This version uses the stepped Mondrian check as the indicator when checked (a dash when indeterminate), maintaining the geometric consistency of the design.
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
      description: 'The theme color for the checkbox',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'The size of the checkbox',
    },
    checked: {
      control: 'boolean',
      description: 'The controlled checked state of the checkbox',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'The default checked state of the checkbox',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled',
    },
    id: {
      control: 'text',
      description: 'ID for the checkbox, useful for label association',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

// Default Checkbox
export const Default: Story = {
  args: {
    id: 'default-checkbox',
    'aria-label': 'Receive updates',
  },
};

// Checked Checkbox
export const Checked: Story = {
  args: {
    id: 'checked-checkbox',
    'aria-label': 'Receive updates',
    defaultChecked: true,
  },
};

// Checkbox with Label
export const WithLabel: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <Checkbox {...args} id="checkbox-with-label" />
      <Label htmlFor="checkbox-with-label" theme={args.theme}>
        Checkbox with Dash
      </Label>
    </div>
  ),
  args: {
    theme: 'blue',
    defaultChecked: true,
  },
};

// Size variants
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Checkbox id="checkbox-sm" size="sm" defaultChecked />
        <Label htmlFor="checkbox-sm">Small Checkbox</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Checkbox id="checkbox-default" defaultChecked />
        <Label htmlFor="checkbox-default">Default Checkbox</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Checkbox id="checkbox-lg" size="lg" defaultChecked />
        <Label htmlFor="checkbox-lg">Large Checkbox</Label>
      </div>
    </div>
  ),
};

// Disabled state
export const Disabled: Story = {
  args: {
    id: 'disabled-checkbox',
    'aria-label': 'Receive updates',
    disabled: true,
  },
};

const allThemes = ['blue', 'neutral', 'red', 'yellow', 'green'] as const;

export const Themes: StoryObj<typeof Checkbox> = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      {allThemes.map((theme) => (
        <div key={theme} style={{ display: 'flex', gap: '12px' }}>
          <Checkbox theme={theme} aria-label={`${theme} unchecked`} />
          <Checkbox
            theme={theme}
            defaultChecked
            aria-label={`${theme} checked`}
          />
        </div>
      ))}
    </div>
  ),
};

export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
