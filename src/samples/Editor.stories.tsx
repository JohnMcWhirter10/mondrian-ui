import type { Meta, StoryObj } from '@storybook/react-vite';
import { EditorSample } from './Editor';

const meta = {
  title: 'Examples/Samples/Editor',
  component: EditorSample,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof EditorSample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
// Fixed local snapshots so these states can be inspected without racing a timer.
export const LoadingAssets: Story = { args: { state: 'loading' } };
export const EmptyAssets: Story = { args: { state: 'empty' } };
export const Exporting: Story = { args: { state: 'exporting' } };
export const Dark: Story = { globals: { mode: 'dark' } };
