import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from './Toast';
import type { ToastProps, ToastViewportPosition } from './Toast.types';

interface DemoProps {
  theme?: ToastProps['theme'];
  position?: ToastViewportPosition;
  duration?: number;
  progress?: boolean;
  flatTrigger?: boolean;
}

/** A button that opens a toast. Radix restarts the toast when `open` flips. */
const Demo = ({
  theme,
  position,
  duration = 5000,
  progress,
  flatTrigger,
}: DemoProps) => {
  const [open, setOpen] = React.useState(false);
  const trigger = <Button onClick={() => setOpen(true)}>Show toast</Button>;
  return (
    <ToastProvider duration={duration} swipeDirection="right">
      {flatTrigger ? (
        <div data-mondrian-interaction="flat">{trigger}</div>
      ) : (
        trigger
      )}
      <Toast
        open={open}
        onOpenChange={setOpen}
        theme={theme}
        progress={progress}
      >
        <ToastTitle>Saved</ToastTitle>
        <ToastDescription>Your changes are stored.</ToastDescription>
        <ToastAction altText="Undo the save">Undo</ToastAction>
        <ToastClose />
      </Toast>
      <ToastViewport position={position} />
    </ToastProvider>
  );
};

const meta: Meta<typeof Demo> = {
  title: 'Feedback/Toast',
  component: Demo,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Stacked rectangles at one screen edge, wrapping `@radix-ui/react-toast`. A toast slides in along one axis and never fades. It closes after `duration`, by the close button, or by swiping away. Pair `ToastAction` with an `altText` so keyboard and screen reader users can reach the action. Default wraps only the Show toast button in `<div data-mondrian-interaction="flat">` for inset hover feedback.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['yellow', 'blue', 'red', 'neutral'],
    },
    position: {
      control: 'select',
      options: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
    },
    duration: { control: 'number' },
    progress: { control: 'boolean' },
    flatTrigger: { table: { disable: true } },
  },
  args: {
    theme: 'yellow',
    position: 'bottom-right',
    duration: 5000,
    progress: false,
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '1rem 0' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {
  render: (args) => <Demo {...args} flatTrigger />,
};

export const Blue: Story = { args: { theme: 'blue' } };
export const Red: Story = { args: { theme: 'red' } };
export const Neutral: Story = { args: { theme: 'neutral' } };

export const WithProgress: Story = { args: { progress: true } };

export const TopLeft: Story = { args: { position: 'top-left' } };

export const Dark: Story = {
  globals: { mode: 'dark' },
};

export const Themes: Story = {
  render: function ThemePreview(args) {
    const [theme, setTheme] = React.useState<DemoProps['theme']>('yellow');
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(['yellow', 'blue', 'red', 'neutral'] as const).map((t) => (
            <Button
              key={t}
              theme={t}
              aria-pressed={t === theme}
              onClick={() => setTheme(t)}
            >
              {t}
            </Button>
          ))}
        </div>
        <Demo {...args} theme={theme} />
      </div>
    );
  },
};
