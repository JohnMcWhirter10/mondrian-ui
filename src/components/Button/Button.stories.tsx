import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '../Dialog';
import { Input } from '../Input';
import { Textarea } from '../Textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../Tabs';

// Define the component metadata for Storybook
const meta: Meta<typeof Button> = {
  title: 'Forms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
          The Button component follows Mondrian's neoplasticism principles with rectangular shapes and primary colors.
          
          ## Theme Names
          We use semantically meaningful names for our themes:
          - 'blue' - Primary color for primary actions
          - 'neutral' - Uses background and text colors for secondary actions
          - 'red' - Error/warning theme for destructive actions
          - 'green' - Success theme for confirmations
          - 'yellow' - Accent color for highlights and attention
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['blue', 'neutral', 'red', 'green', 'yellow'],
      description:
        'The theme color for the button. Green is for success only (saved, completed).',
    },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg'],
      description: 'The size of the button',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Blue: Story = {
  args: {
    children: 'Blue Button',
    theme: 'blue',
  },
};

export const Neutral: Story = {
  args: {
    children: 'Neutral Button',
    theme: 'neutral',
  },
};

export const Red: Story = {
  args: {
    children: 'Red Button',
    theme: 'red',
  },
};

export const Green: Story = {
  name: 'Green (success)',
  args: {
    children: 'Saved',
    theme: 'green',
  },
};

export const Yellow: Story = {
  args: {
    children: 'Yellow Button',
    theme: 'yellow',
  },
};

const allThemes = ['blue', 'neutral', 'red', 'yellow', 'green'] as const;

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      {allThemes.map((theme) => (
        <Button key={theme} theme={theme}>
          {theme}
        </Button>
      ))}
    </div>
  ),
};

export const Pressed: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      {allThemes.map((theme) => (
        <Button key={theme} theme={theme} aria-pressed="true">
          {theme} pressed
        </Button>
      ))}
    </div>
  ),
};

export const Dark: Story = {
  ...Blue,
  globals: { mode: 'dark' },
};

export const Default: Story = { args: { children: 'Save' } };

export const FlatInteractions: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 16rem), 1fr))', gap: 24 }}>
      {['Default', 'Flat'].map((mode) => (
        <section key={mode} data-mondrian-interaction={mode === 'Flat' ? 'flat' : undefined}
          style={{ display: 'grid', gap: 16, minWidth: 0 }}>
          <strong>{mode}</strong>
          <Button>Save</Button>
          <Button disabled>Unavailable</Button>
          <Dialog>
            <DialogTrigger>Preview</DialogTrigger>
            <DialogContent>
              <DialogTitle>Preview</DialogTitle>
              <DialogDescription>Check your project before saving.</DialogDescription>
            </DialogContent>
          </Dialog>
          <Input aria-label={`${mode} project`} placeholder="Project" />
          <Textarea aria-label={`${mode} notes`} placeholder="Notes" />
          <Tabs defaultValue="all">
            <TabsList aria-label={`${mode} projects`}>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="live">Live</TabsTrigger>
            </TabsList>
            <TabsContent value="all">All projects</TabsContent>
            <TabsContent value="live">Live projects</TabsContent>
          </Tabs>
        </section>
      ))}
    </div>
  ),
};
