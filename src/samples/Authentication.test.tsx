import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthenticationSample, VerificationSample } from './Authentication';

test('verification accepts the pasted demo code locally', async () => {
  const user = userEvent.setup();
  render(<VerificationSample />);
  const group = screen.getByRole('group', { name: 'Verification code' });
  expect(group).toHaveAccessibleDescription(/type or paste 123456/i);
  await user.tab();
  const first = screen.getByRole('textbox', { name: 'Verification code' });
  expect(first).toHaveFocus();
  expect(first).toHaveAttribute('autocomplete', 'off');
  await user.paste('123 456');
  await user.click(screen.getByRole('button', { name: 'Verify' }));
  expect(screen.getByRole('status')).toHaveTextContent('Demo code accepted.');
});

test('keyboard correction clears the linked verification error but keeps the hint', async () => {
  const user = userEvent.setup();
  render(<VerificationSample />);
  const group = screen.getByRole('group', { name: 'Verification code' });
  await user.tab();
  const first = screen.getByRole('textbox', { name: 'Verification code' });
  await user.keyboard('123406{Enter}');
  expect(group).toBeInvalid();
  expect(screen.getByRole('alert')).toHaveTextContent(
    'Check all six digits and try again.'
  );
  expect(group).toHaveAccessibleDescription(/type or paste 123456.*try again/i);
  expect(first).toHaveFocus();
  await user.keyboard('{End}{Enter}');
  expect(first).toHaveFocus();
  await user.keyboard('{End}{ArrowLeft}5');
  expect(group).not.toBeInvalid();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(group).toHaveAccessibleDescription(/type or paste 123456/i);
  expect(screen.queryByText(/try again/i)).not.toBeInTheDocument();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('status')).toHaveTextContent('Demo code accepted.');
  await user.keyboard('{Backspace}');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('keyboard submission focuses the first invalid field with its error', async () => {
  const user = userEvent.setup();
  render(<AuthenticationSample />);
  const login = screen.getByRole('button', { name: 'Login' });
  const username = screen.getByLabelText('Username');
  const password = screen.getByLabelText('Password');
  await user.keyboard('{Tab}{Tab}{Tab}{Tab}');
  expect(login).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(username).toHaveFocus();
  expect(username).toHaveAccessibleDescription('Enter a username.');

  await user.keyboard('sam');
  expect(username).toHaveFocus();
  await user.keyboard('{Tab}{Tab}{Tab}');
  expect(login).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(password).toHaveFocus();
  expect(password).toHaveAccessibleDescription('Use at least 8 characters.');
});

test('login rejects blank usernames and short passwords, then accepts eight characters', async () => {
  const user = userEvent.setup();
  render(<AuthenticationSample />);
  const username = screen.getByLabelText('Username');
  const password = screen.getByLabelText('Password');
  expect(password).toHaveAttribute('type', 'password');
  await user.type(username, '  ');
  await user.type(password, '1234567{Enter}');
  expect(username).toHaveAccessibleDescription('Enter a username.');
  expect(password).toBeInvalid();
  expect(password).toHaveAccessibleDescription(/at least 8 characters/i);
  await user.type(username, 'sam');
  await user.type(password, '8{Enter}');
  expect(screen.getByText('Login successful')).toBeInTheDocument();
  expect(password).toHaveValue('');
  await user.click(screen.getByRole('button', { name: 'Login' }));
  expect(screen.queryByText('Login successful')).not.toBeInTheDocument();
});

test('switching modes clears credentials and uses the right password autocomplete', async () => {
  const user = userEvent.setup();
  render(<AuthenticationSample />);
  await user.type(screen.getByLabelText('Password'), 'partial');
  await user.click(screen.getByRole('button', { name: 'Sign Up' }));
  const password = screen.getByLabelText('Password');
  expect(password).toHaveValue('');
  expect(password).toHaveAttribute('autocomplete', 'new-password');
  await user.type(screen.getByLabelText('Username'), 'sam');
  await user.type(password, '12345678');
  await user.click(screen.getByRole('button', { name: 'Sign Up' }));
  expect(screen.getByText('Account created')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Login' }));
  expect(screen.getByLabelText('Password')).toHaveAttribute(
    'autocomplete',
    'current-password'
  );
  expect(screen.queryByText('Account created')).not.toBeInTheDocument();
});

test('password reset requires a valid email before closing and showing the toast', async () => {
  const user = userEvent.setup();
  render(<AuthenticationSample />);
  const link = screen.getByRole('link', { name: 'Forgot password?' });
  await user.click(link);
  const dialog = screen.getByRole('dialog', { name: 'Reset password' });
  const email = screen.getByLabelText('Email');
  await user.type(email, 'sam{Enter}');
  expect(email).toBeInvalid();
  expect(dialog).toBeInTheDocument();
  expect(
    screen.queryByText('Reset password email sent')
  ).not.toBeInTheDocument();
  await user.type(email, '@example.org{Enter}');
  expect(dialog).not.toBeInTheDocument();
  expect(
    await screen.findByText('Reset password email sent')
  ).toBeInTheDocument();
  expect(link).toHaveFocus();
  await user.click(link);
  expect(screen.getByLabelText('Email')).toHaveValue('');
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
