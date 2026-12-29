import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../Input';
import { Textarea } from '../Textarea';
import { Field } from './Field';

test('clears only the error and preserves the hint, caller description and control', async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLInputElement>();
  const email = (error?: string) => (
    <>
      <span id="privacy">Private.</span>
      <Field id="email" label="Email" hint="Work address." error={error}>
        <Input ref={ref} type="email" required name="email" aria-describedby="privacy" />
      </Field>
    </>
  );
  const { rerender } = render(email());
  const control = screen.getByRole('textbox', { name: 'Email' });
  expect(ref.current).toBe(control);
  expect(control).toBeRequired();
  expect(control).toHaveAttribute('id', 'email');
  expect(control).toHaveAccessibleDescription('Private. Work address.');
  const descriptions = control.getAttribute('aria-describedby');
  rerender(email('Enter your email.'));
  expect(control).toHaveAttribute('aria-invalid', 'true');
  expect(control).toHaveAccessibleDescription('Private. Work address. Enter your email.');
  expect(screen.queryByRole('alert')).toBeNull();
  await user.type(control, 'sam@example.org');
  rerender(email());
  expect(control).toHaveFocus();
  expect(control).toHaveValue('sam@example.org');
  expect(control).not.toHaveAttribute('aria-invalid');
  expect(control).toHaveAttribute('aria-describedby', descriptions);
  expect(screen.queryByText('Enter your email.')).toBeNull();
});

test('preserves textarea registration props and omits absent feedback', async () => {
  const user = userEvent.setup();
  const onChange = jest.fn();
  const onBlur = jest.fn();
  const ref = jest.fn();
  const registration = { name: 'message', onChange, onBlur, ref };
  render(
    <Field id="message" label="Message">
      <Textarea {...registration} id="registered-message" rows={4} aria-invalid="grammar" />
    </Field>
  );
  const control = screen.getByLabelText('Message');
  expect(ref).toHaveBeenCalledWith(control);
  expect(control).toHaveAttribute('id', 'registered-message');
  expect(control).toHaveAttribute('name', 'message');
  expect(control).toHaveAttribute('rows', '4');
  expect(control).toHaveAttribute('aria-invalid', 'grammar');
  expect(control).not.toHaveAttribute('aria-describedby');
  await user.type(control, 'Hi');
  await user.tab();
  expect(onChange).toHaveBeenCalled();
  expect(onBlur).toHaveBeenCalled();
});
