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

test('meeting preferences are optional and keyboard accessible', async () => {
  const user = userEvent.setup();
  render(<ContactFormSample />);
  const request = screen.getByRole('switch', { name: 'Request a meeting' });
  expect(request).not.toBeChecked();
  request.focus();
  await user.keyboard(' ');
  await user.tab();
  const team = screen.getByRole('combobox', { name: 'Meeting team' });
  expect(team).toHaveFocus();
  await user.keyboard('sales{ArrowDown}{Enter}');
  expect(team).toHaveValue('Sales');
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByRole('radiogroup', { name: 'Meeting format' })).not.toBeRequired();
  const video = screen.getByRole('radio', { name: 'Video call' });
  await user.click(video);
  await user.keyboard('{ArrowDown>}');
  expect(await screen.findByRole('radio', { name: 'In person', checked: true })).toHaveFocus();
  await user.keyboard('{/ArrowDown}');
  await user.click(screen.getByRole('button', { name: 'Send Message' }));
  expect(screen.getByLabelText('Name *')).toBeInvalid();
  for (const label of ['Meeting team', 'Preferred date', 'Preferred time (UTC)', 'Duration']) {
    const field = screen.getByLabelText(label);
    expect(field).not.toBeRequired();
    expect(field).not.toBeInvalid();
  }
});

test('a meeting request can be sent without preferences and reset clears them', async () => {
  const user = userEvent.setup();
  render(<ContactFormSample />);
  await user.type(screen.getByLabelText('Name *'), 'Sam');
  await user.type(screen.getByLabelText('Email *'), 'sam@example.org');
  await user.click(screen.getByLabelText('Subject *'));
  await user.click(await screen.findByRole('option', { name: 'General Inquiry' }));
  await user.type(screen.getByLabelText('Message *'), 'Can we meet?');
  const request = screen.getByRole('switch', { name: 'Request a meeting' });
  await user.click(request);
  await user.click(screen.getByRole('button', { name: 'Send Message' }));
  expect(screen.getByRole('status')).toHaveTextContent('sent successfully');
  fireEvent.change(screen.getByLabelText('Preferred date'), { target: { value: '2030-05-03' } });
  fireEvent.change(screen.getByLabelText('Preferred time (UTC)'), { target: { value: '14:00' } });
  await user.type(screen.getByLabelText('Duration'), '30');
  await user.click(screen.getByLabelText('Video call'));
  await user.click(screen.getByLabelText('Meeting team'));
  await user.keyboard('sales{ArrowDown}{Enter}');
  await user.click(screen.getByRole('button', { name: 'Reset' }));
  expect(request).not.toBeChecked();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  await user.click(request);
  expect(screen.getByLabelText('Duration')).toHaveValue(null);
  expect(screen.getByLabelText('Video call')).not.toBeChecked();
  for (const label of ['Meeting team', 'Preferred date', 'Preferred time (UTC)']) {
    expect(screen.getByLabelText(label)).toHaveValue('');
  }
});

test('an invalid meeting duration explains how to correct it or leave it blank', async () => {
  const user = userEvent.setup();
  render(<ContactFormSample />);
  await user.click(screen.getByLabelText('Request a meeting'));
  const duration = screen.getByLabelText('Duration');
  await user.type(duration, '0');
  await user.click(screen.getByRole('button', { name: 'Send Message' }));
  expect(duration).toBeInvalid();
  expect(duration).toHaveAccessibleDescription('minutes Enter a positive whole number or leave blank.');
  await user.clear(duration);
  expect(duration).toBeValid();
  expect(duration).toHaveAccessibleDescription('minutes');
});
