import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { MondrianRightArrow } from '../icons';
import { ActionRow } from './ActionRow';

const meta: Meta<typeof ActionRow> = {
  title: 'Actions/ActionRow',
  component: ActionRow,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof ActionRow>;

function Actions({ long = false }) {
  return (
    <ActionRow>
      <Button asChild>
        <a href="#projects">
          {long ? 'View all selected design projects' : 'View work'}&nbsp;
          <MondrianRightArrow size={16} />
        </a>
      </Button>
      <Button asChild theme="neutral">
        <a href="#contact">{long ? 'Contact the design studio' : 'Contact'}</a>
      </Button>
    </ActionRow>
  );
}

export const Default: Story = {
  render: () => (
    <>
      <h2 id="projects">Available width</h2>
      <Actions />
      <h2 id="contact">320px column</h2>
      <div style={{ maxWidth: 320 }}><Actions /></div>
      <h2>Longer labels</h2>
      <div style={{ maxWidth: 320 }}><Actions long /></div>
    </>
  ),
};

export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
