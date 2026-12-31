import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardPrimaryAction,
  CardDescription,
  CardContent,
} from './Card';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '../Dialog';
import { Link } from '../Link';
import { Button } from '../Button/Button';
import { Check, Cross } from '../icons';
import { Box } from '../Box/Box';
import { Separator } from '../Separator';

const meta: Meta<typeof Card> = {
  title: 'Content/Card',
  component: Card,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 400, marginInline: 'auto' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    theme: {
      control: 'select',
      options: ['blue', 'red', 'yellow', 'green', 'neutral'],
      description: 'The theme color for the card',
      table: {
        defaultValue: { summary: 'blue' },
      },
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'The size of the card',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    theme: 'blue',
    size: 'default',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>
          This is a description of the card content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          This is the main content area of the card. It can contain any elements
          like text, images, or other components.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Action Button</Button>
      </CardFooter>
    </Card>
  ),
};

const artwork = `data:image/svg+xml,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 96">
    <path fill="#FFFFFF" d="M0 0h360v96H0z"/>
    <path fill="#D42029" d="M0 0h92v96H0z"/>
    <path fill="#FFDE03" d="M276 58h84v38h-84z"/>
    <path stroke="#000000" stroke-width="4" d="M92 0v96M276 0v96M92 58h268"/>
  </svg>`)}`;

const ProjectCard = ({ withLink, ...args }: React.ComponentProps<typeof Card> & { withLink: boolean }) => (
  <Dialog>
    <Card {...args}>
      <img src={artwork} width="100%" alt="" />
      <CardHeader>
        <CardTitle>
          <DialogTrigger asChild>
            <CardPrimaryAction>Explore the geometric print collection</CardPrimaryAction>
          </DialogTrigger>
        </CardTitle>
        <CardDescription>Published · A catalogue of geometric studies.</CardDescription>
      </CardHeader>
      {withLink && <CardFooter><Link href="#source">View source</Link></CardFooter>}
    </Card>
    <DialogContent>
      <DialogTitle>Print collection</DialogTitle>
      <DialogDescription>Six studies in red, white and yellow.</DialogDescription>
    </DialogContent>
  </Dialog>
);

/** Place one primary action in the title. The image and summary share its hit
 * area. Keep independent links in the footer, after the title. */
export const PrimaryAction: Story = {
  render: (args) => (
    <>
      <ProjectCard {...args} withLink />
      <p id="source" tabIndex={-1}>Source: Studio archive</p>
    </>
  ),
};

export const PrimaryActionWithoutLink: Story = {
  render: (args) => <ProjectCard {...args} withLink={false} />,
};

export const Red: Story = {
  args: {
    theme: 'red',
    size: 'default',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Warning Card</CardTitle>
        <CardDescription>
          This card uses the red theme to indicate caution.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Red cards can be used to highlight warnings or errors that require
          attention.
        </p>
      </CardContent>
      <CardFooter>
        <Button theme="red" size="sm">
          Acknowledge
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Yellow: Story = {
  args: {
    theme: 'yellow',
    size: 'default',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Note Card</CardTitle>
        <CardDescription>
          Yellow theme cards can be used for notes or announcements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          The yellow theme provides high visibility while maintaining the
          Mondrian aesthetic.
        </p>
      </CardContent>
      <CardFooter>
        <Button theme="yellow" size="sm">
          Learn More
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Green: Story = {
  args: {
    theme: 'green',
    size: 'default',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Success Card</CardTitle>
        <CardDescription>
          Green theme indicates success or completion.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Green cards are useful for presenting successful operations or
          completed steps.
        </p>
      </CardContent>
      <CardFooter>
        <Button theme="green" size="sm">
          Continue
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Large: Story = {
  args: {
    theme: 'blue',
    size: 'lg',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Large Card</CardTitle>
        <CardDescription>
          This is a larger variant of the card component.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Large cards can be used for featuring important content or as the main
          focal point of a section.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="lg">Primary Action</Button>
      </CardFooter>
    </Card>
  ),
};

export const Small: Story = {
  args: {
    theme: 'neutral',
    size: 'sm',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Small Card</CardTitle>
        <CardDescription>
          A compact card for secondary information.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Small cards work well for side panels or supporting information.</p>
      </CardContent>
      <CardFooter>
        <Button theme="neutral" size="sm">
          Optional Action
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const NoHeader: Story = {
  args: {
    theme: 'blue',
  },
  render: (args) => (
    <Card {...args}>
      <CardContent>
        <p>
          This is a simplified card without a header, useful for when you just
          need to present content without a title.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Action</Button>
      </CardFooter>
    </Card>
  ),
};

export const NoFooter: Story = {
  args: {
    theme: 'blue',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>No Footer Card</CardTitle>
        <CardDescription>
          This card has no footer section, focusing only on content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Cards without footers are useful when you don&apos;t need action
          buttons or additional information at the bottom.
        </p>
      </CardContent>
    </Card>
  ),
};

export const WithImage: Story = {
  args: {
    theme: 'blue',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Card with Image</CardTitle>
        <CardDescription>
          Cards can contain images in their content area.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          style={{
            width: '100%',
            height: '180px',
            backgroundColor: 'var(--mondrian-blue)',
            marginBottom: '16px',
            border: '2px solid var(--mondrian-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--mondrian-white)',
            fontWeight: 'bold',
          }}
        >
          Image Placeholder
        </div>
        <p>
          Images can be included within card content while maintaining the
          Mondrian aesthetic.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">View Details</Button>
      </CardFooter>
    </Card>
  ),
};

export const WithMultipleActions: Story = {
  args: {
    theme: 'blue',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Multiple Actions</CardTitle>
        <CardDescription>
          Card footers can contain multiple action buttons.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          For more complex interactions, cards can include multiple action
          buttons in the footer.
        </p>
      </CardContent>
      <CardFooter>
        <Button theme="neutral" size="sm">
          Cancel
        </Button>
        <Button size="sm">Confirm</Button>
      </CardFooter>
    </Card>
  ),
};

export const WithIcon: Story = {
  args: {
    theme: 'green',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Check size={24} />
          <CardTitle>Success Status</CardTitle>
        </div>
        <CardDescription>
          Icons can be incorporated in card headers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Using icons alongside titles helps communicate status or purpose at a
          glance.
        </p>
      </CardContent>
      <CardFooter>
        <Button theme="green" size="sm">
          Continue
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const WithErrorState: Story = {
  args: {
    theme: 'red',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Cross size={24} />
          <CardTitle>Error State</CardTitle>
        </div>
        <CardDescription>
          Error state with prominent visual indicators.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          This card demonstrates how to represent error states while maintaining
          the Mondrian aesthetic.
        </p>
      </CardContent>
      <CardFooter>
        <Button theme="red" size="sm">
          Fix Error
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const NestedLayout: Story = {
  args: {
    theme: 'blue',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Nested Content</CardTitle>
        <CardDescription>
          Cards can contain nested layouts and complex content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Box noBorder>
          <h4 style={{ margin: '0 0 8px 0' }}>Section One</h4>
          <p style={{ margin: '0' }}>
            This is the first content section in a nested layout.
          </p>
        </Box>
        <Separator />
        <Box noBorder>
          <h4 style={{ margin: '0 0 8px 0' }}>Section Two</h4>
          <p style={{ margin: '0' }}>
            This is the second content section with different styling.
          </p>
        </Box>
      </CardContent>
      <CardFooter>
        <Button size="sm">View All Sections</Button>
      </CardFooter>
    </Card>
  ),
};

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '24px', padding: '8px 24px 24px 8px' }}>
      {(['blue', 'neutral', 'red', 'yellow', 'green'] as const).map((theme) => (
        <Card key={theme} theme={theme}>
          <CardHeader>
            <CardTitle>{theme} card</CardTitle>
            <CardDescription>One frame, one accent edge.</CardDescription>
          </CardHeader>
          <CardContent>
            The title, body and footer share the same inset.
          </CardContent>
        </Card>
      ))}
    </div>
  ),
};

export const Dark: Story = {
  ...Default,
  globals: { mode: 'dark' },
};
