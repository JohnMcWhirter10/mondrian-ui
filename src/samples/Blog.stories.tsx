import type { Meta, StoryObj } from '@storybook/react-vite';
import { BlogSample } from './Blog';

const meta = {
  title: 'Examples/Samples/Blog',
  component: BlogSample,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A post with reader comments and initial avatars. The breadcrumb and other blogs are display-only; Link renders a span instead of a navigation target.',
      },
    },
  },
} satisfies Meta<typeof BlogSample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
