/** @jsxRuntime classic */
/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import { readFileSync } from 'fs';
import { join } from 'path';
import React from 'react';
import { act, fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithTheme } from '../../test-utils';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from './Toast';
import type { ToastProps, ToastViewportProps } from './Toast.types';

const renderToast = (
  props: Partial<ToastProps> = {},
  viewport: ToastViewportProps = {}
) =>
  renderWithTheme(
    <ToastProvider>
      <Toast open data-testid="toast" {...props}>
        <ToastTitle>Saved</ToastTitle>
        <ToastDescription>Your changes are stored.</ToastDescription>
        <ToastAction altText="Undo the save">Undo</ToastAction>
        <ToastClose />
      </Toast>
      <ToastViewport {...viewport} />
    </ToastProvider>
  );

describe('Toast', () => {
  it('shows a focus outline on the viewport reached with F8', async () => {
    renderToast();
    fireEvent.keyDown(document, { key: 'F8', code: 'F8' });
    expect(screen.getByRole('list')).toHaveFocus();

    const css = readFileSync(join(__dirname, 'Toast.css'), 'utf8');
    const [normal, forced] = css.split('@media (forced-colors: active)');
    const selector = '.mondrian-toast-viewport:focus-visible';
    expect(normal.split(selector)[1]?.split('}')[0] ?? '').toContain(
      'outline: var(--mondrian-focus-width) solid var(--mondrian-focus)'
    );
    expect(forced.split(selector)[1]?.split('}')[0] ?? '').toContain(
      'outline-color: Highlight'
    );
  });

  it('shows title, description and action', () => {
    renderToast();
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('Your changes are stored.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
  });

  it('defaults to the yellow plane', () => {
    renderToast();
    expect(screen.getByTestId('toast')).toHaveClass(
      'mondrian-toast mondrian-toast-yellow'
    );
  });

  it.each(['blue', 'red', 'neutral'] as const)('maps theme %s', (theme) => {
    renderToast({ theme });
    expect(screen.getByTestId('toast')).toHaveClass(`mondrian-toast-${theme}`);
  });

  it('places the viewport at the chosen edge', () => {
    renderToast({}, {
      position: 'top-left',
      'data-testid': 'vp',
    } as ToastViewportProps);
    expect(screen.getByTestId('vp')).toHaveClass(
      'mondrian-toast-viewport-top-left'
    );
  });

  it('closes from the close button, which has an accessible name', async () => {
    const onOpenChange = jest.fn();
    renderToast({ onOpenChange });
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('runs the action handler', async () => {
    const onClick = jest.fn();
    renderWithTheme(
      <ToastProvider>
        <Toast open>
          <ToastTitle>Saved</ToastTitle>
          <ToastAction altText="Undo the save" onClick={onClick}>
            Undo
          </ToastAction>
        </Toast>
        <ToastViewport />
      </ToastProvider>
    );
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onClick).toHaveBeenCalled();
  });

  it('closes itself after duration', async () => {
    jest.useFakeTimers();
    const onOpenChange = jest.fn();
    renderToast({ duration: 500, onOpenChange });
    act(() => {
      jest.advanceTimersByTime(600);
    });
    expect(onOpenChange).toHaveBeenCalledWith(false);
    jest.useRealTimers();
  });

  it('forwards a ref to the toast', () => {
    const ref = React.createRef<HTMLLIElement>();
    renderWithTheme(
      <ToastProvider>
        <Toast open ref={ref}>
          <ToastTitle>Hi</ToastTitle>
        </Toast>
        <ToastViewport />
      </ToastProvider>
    );
    expect(ref.current?.tagName).toBe('LI');
  });

  describe('progress', () => {
    const bar = () => screen.queryByTestId('toast-progress');
    const renderProgress = (
      toast: Partial<ToastProps> = {},
      providerDuration?: number
    ) =>
      renderWithTheme(
        <ToastProvider duration={providerDuration}>
          <Toast open progress {...toast}>
            <ToastTitle>Saved</ToastTitle>
          </Toast>
          <ToastViewport data-testid="vp" />
        </ToastProvider>
      );

    it('is off by default', () => {
      renderToast();
      expect(bar()).not.toBeInTheDocument();
    });

    it('shows a bar sized to the toast duration', () => {
      renderProgress({ duration: 8000 });
      expect(bar()).toBeInTheDocument();
      expect(bar()?.style.getPropertyValue('--mondrian-toast-duration')).toBe(
        '8000ms'
      );
      expect(bar()).toHaveAttribute('aria-hidden', 'true');
    });

    it('falls back to the provider duration, then 5000', () => {
      const { unmount } = renderProgress({}, 3000);
      expect(bar()?.style.getPropertyValue('--mondrian-toast-duration')).toBe(
        '3000ms'
      );
      unmount();
      renderProgress();
      expect(bar()?.style.getPropertyValue('--mondrian-toast-duration')).toBe(
        '5000ms'
      );
    });

    it('shows no bar for a toast that never closes', () => {
      renderProgress({ duration: Infinity });
      expect(bar()).not.toBeInTheDocument();
    });

    it('marks the toast paused while the pointer is over the viewport', async () => {
      const onPause = jest.fn();
      const onResume = jest.fn();
      renderProgress({ onPause, onResume, 'data-testid': 'toast' } as never);
      await userEvent.hover(screen.getByTestId('vp'));
      expect(onPause).toHaveBeenCalled();
      expect(screen.getByTestId('toast')).toHaveAttribute('data-paused');
      await userEvent.unhover(screen.getByTestId('vp'));
      expect(onResume).toHaveBeenCalled();
      expect(screen.getByTestId('toast')).not.toHaveAttribute('data-paused');
    });
  });
});
