import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import {
  Popover,
  PopoverAnchor,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from './Popover';
import type { PopoverContentProps } from './Popover.types';

const meta: Meta<typeof PopoverContent> = {
  title: 'Overlays/Popover',
  component: PopoverContent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A rectangle with a thin frame, wrapping `@radix-ui/react-popover`. It follows `side` and `align` from Radix, and focus returns to the trigger on close. No fades, no motion. Default wraps only the `asChild` trigger in `<div data-mondrian-interaction="flat">` for inset hover feedback.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    side: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
    align: { control: 'select', options: ['start', 'center', 'end'] },
  },
  args: { side: 'bottom', align: 'center' },
  decorators: [
    (Story) => (
      <div style={{ padding: '6rem min(8rem, 10vw)' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PopoverContent>;

const Demo = ({
  flatTrigger,
  ...args
}: PopoverContentProps & { flatTrigger?: boolean }) => {
  const trigger = (
    <PopoverTrigger asChild>
      <Button>Open popover</Button>
    </PopoverTrigger>
  );
  return (
    <Popover>
      {flatTrigger ? (
        <div data-mondrian-interaction="flat">{trigger}</div>
      ) : (
        trigger
      )}
      <PopoverContent aria-label="Grid dimensions" {...args}>
        <p style={{ margin: '0 0 0.75rem' }}>
          Dimensions are set on the grid, not by taste.
        </p>
        <PopoverClose asChild>
          <Button size="sm" theme="neutral">
            Close
          </Button>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
};

export const Default: Story = {
  render: (args) => <Demo {...args} flatTrigger />,
};

export const Placement: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button theme="neutral">{side}</Button>
          </PopoverTrigger>
          <PopoverContent side={side} aria-label={`${side} placement`}>
            Opens on the {side}.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
};

export const WithAnchor: Story = {
  render: () => (
    <Popover>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <PopoverAnchor asChild>
          <div
            style={{
              border: '3px solid var(--mondrian-border)',
              padding: '1rem 2rem',
            }}
          >
            Anchored here
          </div>
        </PopoverAnchor>
        <PopoverTrigger asChild>
          <Button size="sm">Toggle</Button>
        </PopoverTrigger>
      </div>
      <PopoverContent aria-label="Anchor position">
        Positioned against the anchor, not the trigger.
      </PopoverContent>
    </Popover>
  ),
};

export const Dark: Story = {
  render: (args) => <Demo {...args} />,
  globals: { mode: 'dark' },
};
