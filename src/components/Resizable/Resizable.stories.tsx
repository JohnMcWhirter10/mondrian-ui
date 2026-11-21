import type { Meta, StoryObj } from '@storybook/react-vite';
import { Resizable, ResizablePanel, ResizableHandle } from './Resizable';

const meta: Meta<typeof Resizable> = {
  title: 'Layout/Resizable',
  component: Resizable,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
  decorators: [
    (Story) => (
      <div style={{ height: 320 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Resizable>;

export const Default: Story = {
  render: (args) => (
    <Resizable {...args} aria-label="Editor layout">
      <ResizablePanel defaultSize={30} minSize={15}>
        Navigator
      </ResizablePanel>
      <ResizableHandle aria-label="Resize navigator" />
      <ResizablePanel defaultSize={70}>Canvas</ResizablePanel>
    </Resizable>
  ),
};

export const Vertical: Story = {
  args: { direction: 'vertical' },
  render: (args) => (
    <Resizable {...args} aria-label="Stacked layout">
      <ResizablePanel defaultSize={60}>Top</ResizablePanel>
      <ResizableHandle aria-label="Resize panels" />
      <ResizablePanel defaultSize={40}>Bottom</ResizablePanel>
    </Resizable>
  ),
};

export const ThreePanes: Story = {
  render: (args) => (
    <Resizable {...args} aria-label="Three panes">
      <ResizablePanel defaultSize={25}>Left</ResizablePanel>
      <ResizableHandle aria-label="Resize left" />
      <ResizablePanel defaultSize={50}>Middle</ResizablePanel>
      <ResizableHandle aria-label="Resize right" />
      <ResizablePanel defaultSize={25}>Right</ResizablePanel>
    </Resizable>
  ),
};

export const Nested: Story = {
  render: () => (
    <Resizable aria-label="Outer">
      <ResizablePanel defaultSize={35}>Sidebar</ResizablePanel>
      <ResizableHandle aria-label="Resize sidebar" />
      <ResizablePanel defaultSize={65}>
        <Resizable direction="vertical" aria-label="Inner">
          <ResizablePanel defaultSize={50}>Content</ResizablePanel>
          <ResizableHandle aria-label="Resize content" />
          <ResizablePanel defaultSize={50}>Console</ResizablePanel>
        </Resizable>
      </ResizablePanel>
    </Resizable>
  ),
};

export const Dark: Story = {
  globals: { mode: 'dark' },
  render: Default.render,
};
