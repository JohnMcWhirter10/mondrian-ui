import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../Label';
import { Combobox } from './Combobox';

const meta = {
  title: 'Forms/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  args: {
    id: 'city',
    placeholder: 'Find a city',
    options: [
      { value: 'ams', label: 'Amsterdam' },
      { value: 'ber', label: 'Berlin' },
      { value: 'lon', label: 'London', disabled: true },
      { value: 'nyc', label: 'New York' },
      { value: 'par', label: 'Paris' },
      { value: 'rot', label: 'Rotterdam' },
      { value: 'utr', label: 'Utrecht' },
      { value: 'zur', label: 'Zurich' },
    ],
  },
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <Label htmlFor={args.id}>City</Label>
      <Combobox {...args} />
    </div>
  ),
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = {
  args: { id: 'disabled-city', disabled: true, defaultValue: 'ams' },
};
export const Dark: Story = {
  args: { id: 'dark-city' },
  globals: { mode: 'dark' },
};

const themes = ['blue', 'red', 'yellow', 'neutral', 'green'] as const;
export const Themes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      {themes.map((theme) => (
        <div key={theme}>
          <Label id={`label-${theme}`} htmlFor={`city-${theme}`}>
            {theme === 'green' ? 'Success' : theme}
          </Label>
          <Combobox
            {...args}
            id={`city-${theme}`}
            aria-labelledby={`label-${theme}`}
            theme={theme}
          />
        </div>
      ))}
    </div>
  ),
};
