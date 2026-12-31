import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '../components/Button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/Card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/Dialog';
import { Field } from '../components/Field';
import { Form } from '../components/Form';
import { Input } from '../components/Input';
import { InputOTP } from '../components/InputOTP';
import { Link } from '../components/Link';
import { PasswordInput } from '../components/PasswordInput';
import {
  Toast,
  ToastClose,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '../components/Toast';
import { VisuallyHidden } from '../components/VisuallyHidden';
import './Authentication.css';

/** Local demonstration only. No account or email leaves this example. */
export function AuthenticationSample() {
  const [signUp, setSignUp] = useState(false);
  const mode = signUp ? 'Sign Up' : 'Login';

  return (
    <div className="mondrian-authentication">
      <Card>
        <CardHeader>
          <CardTitle>{mode}</CardTitle>
        </CardHeader>
        <CardContent>
          <Credentials key={mode} mode={mode} />
        </CardContent>
        <CardFooter>
          {!signUp && <PasswordReset />}
          <Button
            type="button"
            theme="neutral"
            onClick={() => setSignUp(!signUp)}
          >
            {signUp ? 'Login' : 'Sign Up'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function Credentials({ mode }: { mode: 'Login' | 'Sign Up' }) {
  const signUp = mode === 'Sign Up';
  const id = useId();
  const passwordId = `${id}-password`;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const [attempts, setAttempts] = useState(0);

  // Focus after the errors mount, only on submission, not on edits.
  useEffect(() => {
    if (attempts) {
      form.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus();
    }
  }, [attempts]);
  const [success, setSuccess] = useState(false);
  const usernameError = !username.trim() ? 'Enter a username.' : undefined;
  const passwordError =
    password.length < 8 ? 'Use at least 8 characters.' : undefined;

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (usernameError || passwordError) {
      setSuccess(false);
      setAttempts((count) => count + 1);
      return;
    }
    setAttempts(0);
    setPassword('');
    setSuccess(true);
  }

  return (
    <Form ref={form} noValidate onSubmit={submit} onChange={() => setSuccess(false)}>
      <Field
        id={`${id}-username`}
        label="Username"
        error={attempts ? usernameError : undefined}
      >
        <Input
          required
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </Field>
      <Field
        id={passwordId}
        label="Password"
        error={attempts ? passwordError : undefined}
      >
        <PasswordInput
          id={passwordId}
          required
          autoComplete={signUp ? 'new-password' : 'current-password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>
      <Button type="submit">{mode}</Button>
      {success && (
        <span role="status">
          {signUp ? 'Account created' : 'Login successful'}
        </span>
      )}
    </Form>
  );
}

const demoCode = '123456';

export function VerificationSample() {
  const id = useId();
  const [code, setCode] = useState('');
  const firstCell = useRef<HTMLInputElement>(null);
  const [attempts, setAttempts] = useState(0);
  const accepted = attempts > 0 && code === demoCode;
  const error =
    attempts && !accepted ? 'Check all six digits and try again.' : undefined;

  useEffect(() => {
    if (error) firstCell.current?.focus();
  }, [attempts, error]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempts((count) => count + 1);
  }

  return (
    <div className="mondrian-authentication">
      <Card>
        <CardHeader>
          <CardTitle>Verification demo</CardTitle>
        </CardHeader>
        <CardContent>
          <Form onSubmit={submit}>
            <Field
              id={id}
              label="Verification code"
              error={error}
              hint={`Type or paste ${demoCode}. This demo runs locally. Never enter a real code.`}
            >
              <InputOTP
                id={id}
                name="demoCode"
                aria-label="Verification code"
                inputMode="numeric"
                autoComplete="off"
                value={code}
                ref={firstCell}
                onChange={(value) => {
                  setCode(value);
                  setAttempts(0);
                }}
              />
            </Field>
            {error && (
              <VisuallyHidden key={attempts} role="alert">
                {error}
              </VisuallyHidden>
            )}
            <Button type="submit">Verify</Button>
            {accepted && <span role="status">Demo code accepted.</span>}
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

function PasswordReset() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <ToastProvider>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Link
            href={`#${id}`}
            onClick={(event) => {
              event.preventDefault();
              setSent(false);
              setOpen(true);
            }}
          >
            Forgot password?
          </Link>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset password</DialogTitle>
            <DialogDescription>
              Enter your account email. This demo won’t send a real email.
            </DialogDescription>
          </DialogHeader>
          <Form
            id={id}
            onSubmit={(event) => {
              event.preventDefault();
              setOpen(false);
              setSent(true);
            }}
          >
            <Field id={`${id}-email`} label="Email">
              <Input type="email" autoComplete="email" required />
            </Field>
            <Button type="submit">Send reset email</Button>
          </Form>
        </DialogContent>
      </Dialog>
      <Toast open={sent} onOpenChange={setSent}>
        <ToastTitle>Reset password email sent</ToastTitle>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}
