import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './Breadcrumb';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Navigation/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
An ordered list of links ending in the current page, wrapped in a nav with an accessible name. The last item carries aria-current="page". A slash wraps with the next item. Links share the trail’s type size and use a compact hover fill within a larger click target. The current page is bold. There is no router dependency: pass anchors, or use asChild with your own link component.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    'aria-label': {
      control: 'text',
      description: 'Accessible name of the nav landmark',
      table: { defaultValue: { summary: 'Breadcrumb' } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

const Trail = ({ page = 'Breadcrumb' }: { page?: string }) => (
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="#">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="#">Components</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>{page}</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
);

export const Default: Story = {
  render: (args) => (
    <Breadcrumb {...args}>
      <Trail />
    </Breadcrumb>
  ),
};

export const LongTitle: Story = {
  render: (args) => (
    <Breadcrumb {...args}>
      <Trail page="Building accessible navigation for small screens and large displays" />
    </Breadcrumb>
  ),
};

export const AsChild: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <a href="#home">Home (custom anchor)</a>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

export const Themes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {(['neutral', 'blue', 'red', 'yellow'] as const).map((theme) => (
        <Breadcrumb key={theme} theme={theme}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{theme}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ))}
    </div>
  ),
};

export const Dark: Story = { ...Default, globals: { mode: 'dark' } };
