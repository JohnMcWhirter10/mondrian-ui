import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { SkipLink } from './SkipLink';

const meta = {
  title: 'Navigation/SkipLink',
  component: SkipLink,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { href: '#content' },
} satisfies Meta<typeof SkipLink>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => (
    <>
      <SkipLink {...args} />
      <nav aria-label="Site"><a href="#projects">Projects</a></nav>
      <main id="content" tabIndex={-1}>
        <h1 id="projects">Projects</h1>
        <p>Press Tab to reveal the skip link, Enter to skip navigation, then Tab to reach the button.</p>
        <Button>View project</Button>
      </main>
    </>
  ),
};

export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
