import { useEffect, useId, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Form } from '../Form';
import { Input } from '../Input';
import { Textarea } from '../Textarea';
import { Field } from './Field';

const meta: Meta<typeof Field> = {
  title: 'Forms/Field',
  component: Field,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { description: { component:
      'Wrap one control. Put native props, ref or registration on the child. The host validates and focuses the first invalid control on submit. Field connects the label, hint and error without a live region.'
    } },
  },
};
export default meta;
type Story = StoryObj<typeof Field>;

function Contact() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [validEmail, setValidEmail] = useState(false);
  const [message, setMessage] = useState('');
  const emailError = attempt && !validEmail ? 'Enter a valid email address.' : undefined;
  const messageError = attempt && !message.trim() ? 'Enter a message.' : undefined;

  // Focus after the new descriptions are mounted, never on each keystroke.
  useEffect(() => {
    if (attempt) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [attempt]);

  return (
    <div style={{ maxWidth: 400, marginInline: 'auto' }}>
      <Form ref={form} noValidate onSubmit={(event) => {
        event.preventDefault();
        setAttempt((count) => count + 1);
      }}>
        <Field id={`${id}-email`} label="Email" hint="Use your work address." error={emailError}>
          <Input name="email" type="email" autoComplete="email" required
            onChange={(event) => setValidEmail(event.currentTarget.validity.valid)} />
        </Field>
        <Field id={`${id}-message`} label="Message" hint="Include your project name." error={messageError}>
          <Textarea name="message" rows={4} required
            onChange={(event) => setMessage(event.currentTarget.value)} />
        </Field>
        <Button type="submit">Check message</Button>
      </Form>
    </div>
  );
}

export const Default: Story = { render: () => <Contact /> };
export const Dark: Story = { ...Default, globals: { mode: 'dark' } };
