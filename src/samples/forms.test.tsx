import userEvent from '@testing-library/user-event';
import { fireEvent, render, screen } from '@testing-library/react';
import { ContactFormSample } from './ContactForm';
import { LoginSample } from './Login';

test.each([LoginSample, ContactFormSample])('only the Card frames the sample form', (Sample) => {
  const { container } = render(<Sample />);
  const card = container.querySelector('form')?.closest('.mondrian-card');
  expect(card).toBeInTheDocument();
  expect(card?.closest('.mondrian-box:not(.mondrian-box-no-border)')).toBeNull();
});

test('contact validation flags only missing required fields and clears on reset', () => {
  render(<ContactFormSample />);
  const fields = ['Name *', 'Email *', 'Subject *', 'Message *'].map((label) =>
    screen.getByLabelText(label)
  );
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
  for (const field of fields) {
    expect(field).toBeRequired();
    expect(field).toHaveAccessibleDescription('Please fill in all required fields');
    expect(field).toHaveAttribute('aria-invalid', 'true');
  }
  expect(screen.getByRole('checkbox')).not.toBeRequired();
  fireEvent.change(fields[0], { target: { value: 'Sam' } });
  expect(fields[0]).not.toHaveAttribute('aria-describedby');
  expect(fields[0]).not.toHaveAttribute('aria-invalid', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
  fields.forEach((field) => expect(field).not.toHaveAttribute('aria-invalid', 'true'));
});

test('login exposes required fields and reports missing values after submit', () => {
  render(<LoginSample />);
  const email = screen.getByLabelText('Email');
  const password = screen.getByLabelText('Password');
  expect(email).toBeRequired();
  expect(password).toBeRequired();
  expect(email).not.toHaveAttribute('aria-invalid', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));
  expect(email).toHaveAccessibleDescription('Please fill in all fields');
  expect(password).toHaveAccessibleDescription('Please fill in all fields');
  expect(email).toHaveAttribute('aria-invalid', 'true');
  expect(password).toHaveAttribute('aria-invalid', 'true');
  fireEvent.change(email, { target: { value: 'sam@example.org' } });
  expect(email).not.toHaveAttribute('aria-describedby');
  expect(email).not.toHaveAttribute('aria-invalid', 'true');
  expect(password).toHaveAttribute('aria-invalid', 'true');
});

test('multiple forms keep labels and submit buttons tied to their own controls', () => {
  render(<><LoginSample /><ContactFormSample /><LoginSample /></>);
  const emails = screen.getAllByLabelText(/^Email/);
  expect(emails).toHaveLength(3);
  expect(new Set(emails.map((field) => field.id)).size).toBe(3);
  fireEvent.click(screen.getAllByRole('button', { name: 'Login' })[1]);
  expect(emails[2]).toBeInvalid();
  expect(emails[0]).not.toBeInvalid();
});

test('samples identify personal details and login fields for autofill', () => {
  render(<><ContactFormSample /><LoginSample /></>);
  expect(screen.getByLabelText('Name *')).toHaveAttribute('autocomplete', 'name');
  expect(screen.getByLabelText('Email *')).toHaveAttribute('autocomplete', 'email');
  expect(screen.getByLabelText('Email')).toHaveAttribute('autocomplete', 'username');
  expect(screen.getByLabelText('Password')).toHaveAttribute('autocomplete', 'current-password');
});

test('a failed login replaces the previous success announcement', () => {
  render(<LoginSample />);
  const email = screen.getByLabelText('Email');
  const login = screen.getByRole('button', { name: 'Login' });
  fireEvent.change(email, { target: { value: 'test@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password' } });
  fireEvent.click(login);
  expect(screen.getByRole('status')).toHaveTextContent('successfully logged in');
  fireEvent.change(email, { target: { value: '' } });
  fireEvent.click(login);
  expect(screen.getByRole('alert')).toHaveTextContent('Please fill in');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('a failed contact submission replaces the previous success announcement', async () => {
  const user = userEvent.setup();
  render(<ContactFormSample />);
  const name = screen.getByLabelText('Name *');
  const send = screen.getByRole('button', { name: 'Send Message' });
  await user.type(name, 'Sam');
  await user.type(screen.getByLabelText('Email *'), 'sam@example.org');
  await user.click(screen.getByLabelText('Subject *'));
  await user.click(await screen.findByRole('option', { name: 'Feedback' }));
  await user.type(screen.getByLabelText('Message *'), 'Hi');
  await user.click(send);
  expect(screen.getByRole('status')).toHaveTextContent('sent successfully');
  await user.clear(name);
  await user.click(send);
  expect(screen.getByRole('alert')).toHaveTextContent('Please fill in');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});
