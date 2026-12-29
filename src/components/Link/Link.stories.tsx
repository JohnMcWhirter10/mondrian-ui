import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading, Text } from '../Typography';
import { Link } from './Link';

const meta: Meta<typeof Link> = {
  title: 'Navigation/Link',
  component: Link,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof Link>;

export const Default: Story = {
  render: () => (
    <>
      <Heading>Work at <Link href="#studio">Studio North</Link></Heading>
      <Text id="studio">
        Explore our <Link asChild><a href="#archive">project archive</a></Link> or visit{' '}
        <Link external href="https://example.org" aria-label="Our partner studio">our partner</Link>.
      </Text>
      <Heading level={3} id="archive">Project archive</Heading>
    </>
  ),
};

export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
