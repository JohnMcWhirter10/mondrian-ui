import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup, RadioItem } from './Radio';

// Define metadata for the Radio stories
const meta: Meta<typeof RadioGroup> = {
  title: 'Forms/Radio',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

// Basic RadioGroup story
export const Basic: Story = {
  args: {
    defaultValue: 'option1',
  },
  render: (args) => (
    <RadioGroup aria-label="Options" {...args}>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="option1" />
        Option 1
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="option2" />
        Option 2
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="option3" />
        Option 3
      </label>
    </RadioGroup>
  ),
};

export const Default: Story = { ...Basic };

// RadioGroup with different themes
export const Themes: Story = {
  args: {
    defaultValue: 'blue',
  },
  render: (args) => (
    <RadioGroup aria-label="Themes" {...args}>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="blue" theme="blue" />
        Blue Theme
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="red" theme="red" />
        Red Theme
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="yellow" theme="yellow" />
        Yellow Theme
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="green" theme="green" />
        Green Theme
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="neutral" theme="neutral" />
        Neutral Theme
      </label>
    </RadioGroup>
  ),
};

// RadioGroup with different sizes
export const Sizes: Story = {
  args: {
    defaultValue: 'default',
  },
  render: (args) => (
    <RadioGroup aria-label="Sizes" {...args}>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="sm" size="sm" />
        Small
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="default" />
        Default
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="lg" size="lg" />
        Large
      </label>
    </RadioGroup>
  ),
};

// RadioGroup with horizontal orientation
export const Horizontal: Story = {
  ...Basic,
  args: {
    ...Basic.args,
    orientation: 'horizontal',
  },
};

// RadioGroup with disabled items
export const Disabled: Story = {
  args: {
    defaultValue: 'option1',
  },
  render: (args) => (
    <RadioGroup aria-label="Options" {...args}>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="option1" />
        Enabled
      </label>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioItem value="option2" disabled />
        Disabled
      </label>
    </RadioGroup>
  ),
};
export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
