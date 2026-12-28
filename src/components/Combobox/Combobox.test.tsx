import * as React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Combobox } from './index';
import { Label } from '../Label';

const options = [
  { value: 'r', label: 'Red' },
  { value: 'y', label: 'Yellow', disabled: true },
  { value: 'b', label: 'Blue' },
];

function setup() {
  const change = jest.fn();
  const user = userEvent.setup();
  const ref = React.createRef<HTMLInputElement>();
  render(
    <>
      <Label htmlFor="paint">Paint</Label>
      <Combobox id="paint" ref={ref} options={options} onValueChange={change} />
      <button>Next</button>
    </>
  );
  const input = screen.getByRole('combobox', { name: 'Paint' });
  expect(ref.current).toBe(input);
  return { input, change, user };
}

test('keeps input focus and a valid active descendant, skips disabled rows and commits once', async () => {
  const { input, change, user } = setup();
  expect(input).not.toHaveAttribute('aria-controls');
  await user.tab();
  await user.keyboard('{ArrowDown}');
  expect(input).toHaveFocus();
  expect(input).toHaveAttribute(
    'aria-controls',
    screen.getByRole('listbox').id
  );
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(input).toHaveAttribute(
    'aria-activedescendant',
    screen.getByText('Red').id
  );
  await user.keyboard('{ArrowDown}');
  expect(input).toHaveAttribute(
    'aria-activedescendant',
    screen.getByText('Blue').id
  );
  expect(screen.getByText('Blue')).toHaveAttribute('aria-selected', 'false');
  await user.keyboard('{Enter}');
  expect(change).toHaveBeenCalledTimes(1);
  expect(change).toHaveBeenCalledWith('b');
  expect(input).toHaveValue('Blue');
  expect(input).toHaveFocus();
  expect(input).not.toHaveAttribute('aria-controls');
  await user.keyboard('{ArrowUp}{ArrowUp}');
  expect(screen.getByText('Blue')).toHaveAttribute('aria-selected', 'true');
  expect(input).toHaveAttribute(
    'aria-activedescendant',
    screen.getByText('Red').id
  );
  await user.keyboard('{Escape}');
  expect(input).toHaveValue('Blue');
  expect(change).toHaveBeenCalledTimes(1);
});

test('filtering clears stale IDs; no matches and disabled matches cannot commit', async () => {
  const { input, change, user } = setup();
  await user.click(input);
  await user.keyboard('{ArrowDown}YE');
  expect(input).not.toHaveAttribute('aria-activedescendant');
  expect(screen.getAllByRole('option')).toHaveLength(1);
  await user.click(screen.getByText('Yellow'));
  await user.keyboard('{ArrowDown}{Enter}x');
  expect(screen.getByRole('status')).toHaveTextContent('No results');
  expect(screen.queryByRole('option')).not.toBeInTheDocument();
  expect(input).not.toHaveAttribute('aria-activedescendant');
  await user.tab();
  expect(screen.getByText('Next')).toHaveFocus();
  expect(input).toHaveAttribute('aria-expanded', 'false');
  expect(input).toHaveValue('');
  expect(change).not.toHaveBeenCalled();
});

test('only option presses prevent focus changes, not the scroll container', async () => {
  const { user, input } = setup();
  await user.click(input);
  const popup = screen.getByRole('listbox').parentElement!;
  expect(fireEvent.mouseDown(popup)).toBe(true);
  popup.focus();
  await waitFor(() => expect(input).toHaveFocus());
  expect(input).toHaveAttribute('aria-expanded', 'true');
  expect(fireEvent.mouseDown(screen.getByText('Blue'))).toBe(false);
});

test('the listbox shares the explicit accessible name of the input', async () => {
  const user = userEvent.setup();
  render(<Combobox id="paint" aria-label="Paint" options={options} />);
  await user.click(screen.getByRole('combobox'));
  expect(screen.getByRole('listbox')).toHaveAccessibleName('Paint');
});

test('anchor interaction stays open and pointer selection retains focus', async () => {
  const { input, change, user } = setup();
  await user.click(input);
  await user.click(input);
  expect(input).toHaveAttribute('aria-expanded', 'true');
  await user.click(screen.getByText('Blue'));
  expect(input).toHaveFocus();
  expect(input).toHaveValue('Blue');
  expect(change).toHaveBeenCalledTimes(1);
});

test('disabling while open discards edits and does not reopen on enable', async () => {
  const user = userEvent.setup();
  const props = { id: 'paint', options, defaultValue: 'r' };
  const { rerender } = render(<Combobox {...props} />);
  const input = screen.getByRole('combobox');
  await user.clear(input);
  await user.type(input, 'b');
  rerender(<Combobox {...props} disabled />);
  expect(input).toHaveValue('Red');
  rerender(<Combobox {...props} />);
  expect(input).toHaveAttribute('aria-expanded', 'false');
});

test('opening with ArrowUp scrolls the last option into view on mount', async () => {
  const { user } = setup();
  const scroll = jest.spyOn(HTMLElement.prototype, 'scrollIntoView');
  try {
    await user.tab();
    await user.keyboard('{ArrowUp}');
    await waitFor(() =>
      expect(scroll.mock.contexts).toContain(screen.getByText('Blue'))
    );
  } finally {
    scroll.mockRestore();
  }
});

test('native editing and IME Enter do not commit', async () => {
  const { input, change, user } = setup();
  await user.type(input, 'red{Home}');
  expect((input as HTMLInputElement).selectionStart).toBe(0);
  await user.keyboard('{End}{ArrowDown}');
  expect((input as HTMLInputElement).selectionStart).toBe(3);
  fireEvent.keyDown(input, { key: 'Enter', isComposing: true });
  expect(change).not.toHaveBeenCalled();
  await user.keyboard('{Escape}');
  expect(input).toHaveFocus();
  expect(input).toHaveValue('');
});

test('controlled selection follows the caller and a disabled field cannot open', async () => {
  const user = userEvent.setup();
  const props = { id: 'paint', options, value: 'r', onValueChange: jest.fn() };
  const { rerender } = render(<Combobox {...props} />);
  const input = screen.getByRole('combobox');
  await user.click(input);
  await user.click(screen.getByText('Blue'));
  expect(props.onValueChange).toHaveBeenCalledWith('b');
  expect(input).toHaveValue('Red');
  rerender(<Combobox {...props} value="b" disabled />);
  expect(input).toHaveValue('Blue');
  await user.click(input);
  expect(input).toHaveAttribute('aria-expanded', 'false');
});
