import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from './Label';
import { Input } from '../Input/Input';

const meta: Meta<typeof Label> = {
  title: 'Forms/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Label component following Mondrian neoplasticism design principles.',
      },
    },
  },
  argTypes: {
    theme: {
      control: 'select',
      options: ['blue', 'neutral', 'red', 'green', 'yellow'],
      description: 'Retained for compatibility. Label text uses the same readable color in every theme.',
      table: { defaultValue: { summary: 'blue' } },
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'The size of the label',
      table: { defaultValue: { summary: 'default' } },
    },
    asChild: {
      control: 'boolean',
      description:
        'When true, the component renders its children directly with props forwarded',
      table: { defaultValue: { summary: 'false' } },
    },
    children: {
      control: 'text',
      description: 'The content to display in the label',
    },
  },
  args: {
    children: 'Label Text',
  },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {},
};

export const WithInput: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <Label {...args} htmlFor="storybook-input">
        Email Address
      </Label>
      <Input id="storybook-input" placeholder="Enter your email" />
    </div>
  ),
  args: {
    theme: 'blue',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Label size="sm">
        Small Label
      </Label>
      <Label>Default Label</Label>
      <Label size="lg">
        Large Label
      </Label>
    </div>
  ),
};

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Label theme="blue">
        Blue Theme
      </Label>
      <Label theme="neutral">
        Neutral Theme
      </Label>
      <Label theme="red">
        Red Theme
      </Label>
      <Label theme="green">
        Green Theme
      </Label>
      <Label theme="yellow">
        Yellow Theme
      </Label>
    </div>
  ),
};

export const AsChild: Story = {
  render: () => (
    <Label asChild>
      <button
        type="button"
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        Custom Element with Label Styling
      </button>
    </Label>
  ),
};

export const Dark: Story = {
  globals: { mode: 'dark' },
};
