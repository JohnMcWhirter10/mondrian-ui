import { render, screen, fireEvent } from '@testing-library/react';
import {
  PLANE_THEMES_WITH_GREEN,
  itAppliesThemeClasses,
  itForwardsRef,
  itPassesThroughAttributes,
} from '../../test-utils';
import { Resizable, ResizablePanel, ResizableHandle } from './Resizable';

// jsdom has no PointerEvent, so clientX would be lost without this.
beforeAll(() => {
  if (!window.PointerEvent) {
    class PointerEventPolyfill extends MouseEvent {
      pointerId: number;
      constructor(type: string, init: PointerEventInit = {}) {
        super(type, init);
        this.pointerId = init.pointerId ?? 0;
      }
    }
    (window as unknown as { PointerEvent: unknown }).PointerEvent =
      PointerEventPolyfill;
  }
});

const setup = (
  props: React.ComponentProps<typeof Resizable> = {},
  panelProps: Partial<React.ComponentProps<typeof ResizablePanel>> = {}
) =>
  render(
    <Resizable aria-label="Split" {...props}>
      <ResizablePanel defaultSize={40} {...panelProps}>
        One
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={60}>Two</ResizablePanel>
    </Resizable>
  );

const panels = () =>
  Array.from(
    document.querySelectorAll<HTMLElement>('.mondrian-resizable-panel')
  );

describe('Resizable', () => {
  it('renders panels at their percentage sizes', () => {
    setup();
    expect(panels().map((p) => p.style.flexBasis)).toEqual(['40%', '60%']);
  });

  it('keeps control of panel sizing even with untyped styling props', () => {
    // @ts-expect-error Panel layout is internal, even for JavaScript callers.
    setup({}, { style: { padding: 0 } });
    expect(panels()[0].style.flexBasis).toBe('40%');
    expect(panels()[0].style.padding).toBe('');
  });

  it('shares leftover space between panels without a default size', () => {
    render(
      <Resizable>
        <ResizablePanel defaultSize={50}>A</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>B</ResizablePanel>
      </Resizable>
    );
    expect(panels().map((p) => p.style.flexBasis)).toEqual(['50%', '50%']);
  });

  it('exposes a separator with value and orientation', () => {
    setup();
    const sep = screen.getByRole('separator', { name: 'Resize' });
    expect(sep).toHaveAttribute('aria-valuenow', '40');
    expect(sep).toHaveAttribute('aria-valuemin', '10');
    expect(sep).toHaveAttribute('aria-valuemax', '90');
    expect(sep).toHaveAttribute('aria-orientation', 'vertical');
    expect(sep).toHaveAttribute('tabindex', '0');
  });

  it('uses a horizontal separator for vertical stacks', () => {
    setup({ direction: 'vertical' });
    expect(screen.getByRole('separator')).toHaveAttribute(
      'aria-orientation',
      'horizontal'
    );
    expect(document.querySelector('.mondrian-resizable')).toHaveClass(
      'mondrian-resizable-vertical'
    );
  });

  it('moves with the arrow keys and keeps the total at 100', () => {
    const onLayout = jest.fn();
    setup({ onLayout });
    const sep = screen.getByRole('separator');
    fireEvent.keyDown(sep, { key: 'ArrowRight' });
    expect(sep).toHaveAttribute('aria-valuenow', '42');
    expect(onLayout).toHaveBeenLastCalledWith([42, 58]);
    fireEvent.keyDown(sep, { key: 'ArrowLeft' });
    fireEvent.keyDown(sep, { key: 'ArrowLeft' });
    expect(sep).toHaveAttribute('aria-valuenow', '38');
  });

  it('uses up and down keys when vertical', () => {
    setup({ direction: 'vertical' });
    const sep = screen.getByRole('separator');
    fireEvent.keyDown(sep, { key: 'ArrowDown' });
    expect(sep).toHaveAttribute('aria-valuenow', '42');
    fireEvent.keyDown(sep, { key: 'ArrowRight' });
    expect(sep).toHaveAttribute('aria-valuenow', '42');
  });

  it('moves faster with Shift and jumps with Home and End', () => {
    setup();
    const sep = screen.getByRole('separator');
    fireEvent.keyDown(sep, { key: 'ArrowRight', shiftKey: true });
    expect(sep).toHaveAttribute('aria-valuenow', '50');
    fireEvent.keyDown(sep, { key: 'Home' });
    expect(sep).toHaveAttribute('aria-valuenow', '10');
    fireEvent.keyDown(sep, { key: 'End' });
    expect(sep).toHaveAttribute('aria-valuenow', '90');
  });

  it('respects minSize and maxSize', () => {
    setup({}, { minSize: 30, maxSize: 45 });
    const sep = screen.getByRole('separator');
    fireEvent.keyDown(sep, { key: 'End' });
    expect(sep).toHaveAttribute('aria-valuenow', '45');
    fireEvent.keyDown(sep, { key: 'Home' });
    expect(sep).toHaveAttribute('aria-valuenow', '30');
  });

  it('resizes by dragging and shows the dragging state', () => {
    setup();
    const group = document.querySelector('.mondrian-resizable') as HTMLElement;
    group.getBoundingClientRect = () =>
      ({ width: 1000, height: 400 }) as DOMRect;
    const sep = screen.getByRole('separator');
    fireEvent.pointerDown(sep, { clientX: 400, pointerId: 1 });
    expect(sep).toHaveAttribute('data-dragging');
    fireEvent.pointerMove(sep, { clientX: 500, pointerId: 1 });
    expect(sep).toHaveAttribute('aria-valuenow', '50');
    fireEvent.pointerUp(sep, { pointerId: 1 });
    expect(sep).not.toHaveAttribute('data-dragging');
    fireEvent.pointerMove(sep, { clientX: 700, pointerId: 1 });
    expect(sep).toHaveAttribute('aria-valuenow', '50');
  });

  it('ignores zero height, clamps vertical drags and stops on cancel', () => {
    const onLayout = jest.fn();
    setup({ direction: 'vertical', onLayout }, { maxSize: 55 });
    const sep = screen.getByRole('separator');
    fireEvent.pointerDown(sep, { clientY: 100 });
    fireEvent.pointerMove(sep, { clientY: 120 });
    expect(onLayout).not.toHaveBeenCalled();
    screen.getByRole('group').getBoundingClientRect = () =>
      ({ height: 200 }) as DOMRect;
    fireEvent.pointerMove(sep, { clientY: 150 });
    expect(onLayout).toHaveBeenCalledWith([55, 45]);
    fireEvent.pointerMove(sep, { clientY: 160 });
    fireEvent.pointerCancel(sep);
    fireEvent.pointerMove(sep, { clientY: 100 });
    expect(onLayout).toHaveBeenCalledTimes(1);
    expect(sep).not.toHaveAttribute('data-dragging');
  });

  it('ignores unrelated keys', () => {
    setup();
    const sep = screen.getByRole('separator');
    fireEvent.keyDown(sep, { key: 'a' });
    expect(sep).toHaveAttribute('aria-valuenow', '40');
  });

  it('supports three panels with two independent splitters', () => {
    render(
      <Resizable>
        <ResizablePanel defaultSize={30}>A</ResizablePanel>
        <ResizableHandle aria-label="First" />
        <ResizablePanel defaultSize={30}>B</ResizablePanel>
        <ResizableHandle aria-label="Second" />
        <ResizablePanel defaultSize={40}>C</ResizablePanel>
      </Resizable>
    );
    fireEvent.keyDown(screen.getByRole('separator', { name: 'Second' }), {
      key: 'ArrowRight',
    });
    expect(panels().map((p) => p.style.flexBasis)).toEqual([
      '30%',
      '32%',
      '38%',
    ]);
    expect(screen.getByRole('separator', { name: 'First' })).toHaveAttribute(
      'aria-valuenow',
      '30'
    );
  });

  itForwardsRef<HTMLDivElement>({
    render: (ref) => (
      <Resizable ref={ref}>
        <ResizablePanel>A</ResizablePanel>
      </Resizable>
    ),
    tagName: 'DIV',
    className: 'mondrian-resizable',
  });

  itPassesThroughAttributes({
    render: (props) => (
      <Resizable {...props}>
        <ResizablePanel>A</ResizablePanel>
      </Resizable>
    ),
  });

  itAppliesThemeClasses({
    themes: PLANE_THEMES_WITH_GREEN,
    defaultTheme: 'blue',
    render: (theme) => (
      <Resizable theme={theme}>
        <ResizablePanel>A</ResizablePanel>
      </Resizable>
    ),
    classFor: (theme) => theme,
  });

  it('is red when active by default and accepts a activeTheme', () => {
    const { rerender } = render(
      <Resizable>
        <ResizablePanel>A</ResizablePanel>
      </Resizable>
    );
    const group = () =>
      document.querySelector('.mondrian-resizable') as HTMLElement;
    expect(group()).toHaveClass('mondrian-resizable-active-red');
    rerender(
      <Resizable activeTheme="yellow">
        <ResizablePanel>A</ResizablePanel>
      </Resizable>
    );
    expect(group()).toHaveClass('mondrian-resizable-active-yellow');
    expect(group()).not.toHaveClass('mondrian-resizable-active-red');
  });
});

it('links each keyboard splitter to its primary panel and preserves caller ids', () => {
  render(
    <Resizable>
      <ResizablePanel id="tree">Tree</ResizablePanel>
      <ResizableHandle aria-label="Resize tree" />
      <ResizablePanel>Editor</ResizablePanel>
      <ResizableHandle aria-label="Resize editor" />
      <ResizablePanel>Preview</ResizablePanel>
    </Resizable>
  );
  const [tree, editor] = screen.getAllByRole('separator');
  expect(tree).toHaveAttribute('aria-controls', 'tree');
  const target = editor.getAttribute('aria-controls');
  expect(document.getElementById(target ?? '')).toBe(screen.getByText('Editor'));
});
