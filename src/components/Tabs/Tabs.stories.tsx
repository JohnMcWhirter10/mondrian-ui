import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';
import { Card, CardHeader, CardTitle, CardDescription } from '../Card';
import { Grid, GridItem } from '../Grid';

const meta: Meta<typeof Tabs> = {
  title: 'Navigation/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A view switcher built on `@radix-ui/react-tabs`. The active trigger has a theme edge and underline. The panel shares the list border by default. `variant="filter"` removes the frame and pairs horizontal tabs in narrow columns. Arrow keys, Home and End come from Radix; only the active panel is rendered.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['yellow', 'blue', 'red', 'green', 'neutral'],
    },
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
  },
  decorators: [
    (Story, { args }) => (
      <div style={{ width: `min(${args.variant === 'filter' ? 900 : 420}px, 100vw - 2rem)` }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const Demo = (args: React.ComponentProps<typeof Tabs>) => (
  <Tabs defaultValue="overview" {...args}>
    <TabsList aria-label="Project">
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="activity">Activity</TabsTrigger>
      <TabsTrigger value="settings">Settings</TabsTrigger>
    </TabsList>
    <TabsContent value="overview">A summary of the project.</TabsContent>
    <TabsContent value="activity">Recent changes appear here.</TabsContent>
    <TabsContent value="settings">Configure the project.</TabsContent>
  </Tabs>
);

export const Default: Story = { render: (args) => <Demo {...args} /> };

const projects = [
  { name: 'Studio directory', status: 'Deployed' },
  { name: 'Exhibition guide', status: 'In Progress' },
  { name: 'Print catalogue', status: 'Archived' },
];
const filters = ['All', ...new Set(projects.map(({ status }) => status))];
const filterValue = (label: string) => label.toLowerCase().replaceAll(' ', '-');

export const Filter: Story = {
  args: { variant: 'filter', defaultValue: 'all' },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Project status">
        {filters.map((filter) => (
          <TabsTrigger key={filter} value={filterValue(filter)}>{filter}</TabsTrigger>
        ))}
      </TabsList>
      {filters.map((filter) => (
        <TabsContent key={filter} value={filterValue(filter)}>
          <Grid columns="repeat(auto-fit, minmax(min(100%, 14rem), 1fr))" gap="medium">
            {projects.filter(({ status }) => filter === 'All' || status === filter).map(({ name, status }) => (
              <GridItem key={name}>
                <Card theme="neutral">
                  <CardHeader>
                    <CardTitle>{name}</CardTitle>
                    <CardDescription>{status}</CardDescription>
                  </CardHeader>
                </Card>
              </GridItem>
            ))}
          </Grid>
        </TabsContent>
      ))}
    </Tabs>
  ),
};

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--mondrian-spacing-large)' }}>
      {(['blue', 'neutral', 'red', 'yellow', 'green'] as const).map((theme) => (
        <Demo key={theme} theme={theme} />
      ))}
    </div>
  ),
};

export const Vertical: Story = {
  render: () => <Demo orientation="vertical" />,
};

export const Disabled: Story = {
  render: () => (
    <Tabs defaultValue="a">
      <TabsList aria-label="Disabled example">
        <TabsTrigger value="a">Available</TabsTrigger>
        <TabsTrigger value="b" disabled>
          Locked
        </TabsTrigger>
      </TabsList>
      <TabsContent value="a">Only this tab can be opened.</TabsContent>
      <TabsContent value="b">Locked content.</TabsContent>
    </Tabs>
  ),
};

export const Dark: Story = {
  render: () => <Demo />,
  globals: { mode: 'dark' },
};
