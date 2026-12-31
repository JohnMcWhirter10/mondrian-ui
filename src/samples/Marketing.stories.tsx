import type { Meta, StoryObj } from '@storybook/react-vite';
import { MarketingSample } from './Marketing';

const meta = {
  title: 'Examples/Samples/Marketing',
  component: MarketingSample,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MarketingSample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
