import { fireEvent, render, screen } from '@testing-library/react';
import { ContactFormSample } from './ContactForm';
import { LoginSample } from './Login';

test('contact validation flags only missing required fields and clears on reset', () => {
  render(<ContactFormSample />);
  const fields = ['Name *', 'Email *', 'Subject *', 'Message *'].map((label) =>
    screen.getByLabelText(label)
  );
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
  for (const field of fields) {
    expect(field).toBeRequired();
    expect(field).toHaveAttribute('aria-invalid', 'true');
  }
  expect(screen.getByRole('checkbox')).not.toBeRequired();
  fireEvent.change(fields[0], { target: { value: 'Sam' } });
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
  expect(email).toHaveAttribute('aria-invalid', 'true');
  expect(password).toHaveAttribute('aria-invalid', 'true');
  fireEvent.change(email, { target: { value: 'sam@example.org' } });
  expect(email).not.toHaveAttribute('aria-invalid', 'true');
  expect(password).toHaveAttribute('aria-invalid', 'true');
});
