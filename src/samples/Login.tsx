import React, { useState } from 'react';
import { Box } from '../components/Box';
import { Button } from '../components/Button';
import { Form } from '../components/Form';
import { Input } from '../components/Input';
import { Label } from '../components/Label';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '../components/Card';
import { Alert, AlertTitle, AlertDescription } from '../components/Alert';

export const LoginSample = () => {
  const formId = React.useId();
  const errorId = `${formId}-error`;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // Simulate API login
    if (email === 'test@example.com' && password === 'password') {
      setSuccess(true);
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <Box noBorder>
      <Card>
        <CardHeader>
          <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert theme="red">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription id={errorId}>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert theme="green">
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>
                You have successfully logged in!
              </AlertDescription>
            </Alert>
          )}

          <Form id={formId} onSubmit={handleSubmit}>
            <Label htmlFor={`${formId}-email`}>Email</Label>
            <Input
              id={`${formId}-email`}
              aria-required="true"
              aria-invalid={!!error && !email}
              aria-describedby={error && !email ? errorId : undefined}
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />

            <Label htmlFor={`${formId}-password`}>Password</Label>
            <Input
              id={`${formId}-password`}
              aria-required="true"
              aria-invalid={!!error && !password}
              aria-describedby={error && !password ? errorId : undefined}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </Form>
        </CardContent>
        <CardFooter>
          <Button theme="blue" type="submit" form={formId}>
            Login
          </Button>
        </CardFooter>
      </Card>
    </Box>
  );
};
