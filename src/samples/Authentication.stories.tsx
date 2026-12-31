import type { Meta, StoryObj } from '@storybook/react-vite';
import { AuthenticationSample } from './Authentication';

const meta = {
  title: 'Examples/Samples/Authentication',
  component: AuthenticationSample,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof AuthenticationSample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
