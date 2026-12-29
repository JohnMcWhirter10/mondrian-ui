import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading, Text } from '../Typography';
import { Timeline, TimelineItem } from './Timeline';

const meta: Meta<typeof Timeline> = {
  title: 'Content/Timeline',
  component: Timeline,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { description: { component:
      'An ordered history in the order you supply. Provide dateTime only for machine-readable dates. The rule is decorative. Narrow columns put dates above the content.'
    } },
  },
};
export default meta;
type Story = StoryObj<typeof Timeline>;

export const Default: Story = {
  render: (args) => (
    <Timeline aria-label="Career history" {...args}>
      <TimelineItem date="Present">
        <Heading level={3} rule={false}>Design systems lead</Heading>
        <Text>Maintaining a shared library of accessible React components.</Text>
      </TimelineItem>
      <TimelineItem date="May 2023" dateTime="2023-05">
        <Heading level={3} rule={false}>Frontend engineer</Heading>
        <Text>Built a searchable print archive with TypeScript and CSS Grid.</Text>
      </TimelineItem>
      <TimelineItem date="2019–2022">
        <Heading level={3} rule={false}>Exhibition designer</Heading>
        <Text>Designed catalogues and gallery wayfinding.</Text>
      </TimelineItem>
    </Timeline>
  ),
};

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--mondrian-spacing-large)' }}>
      {(['blue', 'red', 'yellow', 'neutral'] as const).map((theme) => (
        <Timeline key={theme} theme={theme} aria-label={`${theme} milestones`}>
          <TimelineItem date="2024" dateTime="2024">Archive opened</TimelineItem>
          <TimelineItem date="2025" dateTime="2025">Catalogue published</TimelineItem>
        </Timeline>
      ))}
    </div>
  ),
};

export const Dark: Story = { ...Default, globals: { mode: 'dark' } };
