import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../Table';
import { Grid, GridItem } from './Grid';

const meta: Meta<typeof Grid> = {
  title: 'Layout/Grid',
  component: Grid,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Grid arranges content without table semantics. By default, items are unlined and unpadded. Enable lines for a continuous mesh with Table spacing, small type and a themed first item. Use Table for tabular data.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    lines: {
      control: 'boolean',
      description: 'Draw uniform grid lines',
      table: { defaultValue: { summary: 'false' } },
    },
    theme: {
      control: 'select',
      options: ['blue', 'neutral', 'red', 'yellow'],
      description: 'First item color when lines are on',
      table: { defaultValue: { summary: 'neutral' } },
    },
    columns: {
      control: 'text',
      description: 'Column count, CSS template, or responsive counts at base, md and lg',
      table: { defaultValue: { summary: '12' } },
    },
    gap: {
      control: 'select',
      options: ['none', 'small', 'medium', 'large'],
      description: 'Spacing between items; ignored when lines are on',
      table: { defaultValue: { summary: 'none' } },
    },
  },
  args: { columns: 12, gap: 'none' },
};

export default meta;
type Story = StoryObj<typeof Grid>;

export const Default: Story = {
  render: (args) => (
    <Grid {...args}>
      <GridItem span={8}>Span 8</GridItem>
      <GridItem span={4}>Span 4</GridItem>
      <GridItem span={3}>Span 3</GridItem>
      <GridItem span={9}>Span 9</GridItem>
    </Grid>
  ),
};

export const Responsive: Story = {
  args: { columns: { base: 1, md: 2, lg: 3 }, lines: true, theme: 'blue' },
  argTypes: { columns: { control: 'object' } },
  render: (args) => (
    <Grid {...args}>
      {['Projects', 'Skills', 'Education', 'Experience', 'Studio', 'Contact'].map(label => (
        <GridItem key={label}>{label}</GridItem>
      ))}
    </Grid>
  ),
};

export const Composition: Story = {
  render: () => (
    <Grid columns={4} lines>
      <GridItem span={2} rowSpan={2}>Large plane</GridItem>
      <GridItem span={2}>Upper</GridItem>
      <GridItem>A</GridItem>
      <GridItem>B</GridItem>
    </Grid>
  ),
};

export const Lines: Story = {
  args: { columns: 3, lines: true },
  render: (args) => (
    <Grid {...args}>
      <GridItem span={2}>Two</GridItem>
      <GridItem>One</GridItem>
      <GridItem span={3}>Three</GridItem>
    </Grid>
  ),
};

export const Themes: Story = {
  render: () => (
    <Grid columns={1} gap="large">
      {(['blue', 'neutral', 'red', 'yellow'] as const).map((theme) => (
        <Grid key={theme} columns={2} lines theme={theme}>
          <GridItem>{theme}</GridItem>
          <GridItem>Content</GridItem>
        </Grid>
      ))}
    </Grid>
  ),
};

export const Dark: Story = {
  ...Themes,
  globals: { mode: 'dark' },
};

export const TableAndGrid: Story = {
  args: { theme: 'blue' },
  render: ({ theme }) => (
    <Grid columns="repeat(auto-fit, minmax(min(100%, 18rem), 1fr))" gap="large">
      <GridItem>
        <h3>Table</h3>
        <Table theme={theme} aria-label="Inventory">
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
              <TableHead>Quantity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Canvas</TableCell>
              <TableCell>12</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </GridItem>
      <GridItem>
        <h3>Lined Grid</h3>
        <Grid columns={2} lines theme={theme}>
          <GridItem>Material</GridItem>
          <GridItem>Quantity</GridItem>
          <GridItem>Canvas</GridItem>
          <GridItem>12</GridItem>
        </Grid>
      </GridItem>
    </Grid>
  ),
};
