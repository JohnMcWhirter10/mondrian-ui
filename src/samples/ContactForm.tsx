import React, { useState } from 'react';
import { Box } from '../components/Box';
import './ContactForm.css';
import { Form } from '../components/Form';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Textarea } from '../components/Textarea';
import { Label } from '../components/Label';
import { Checkbox } from '../components/Checkbox';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '../components/Select';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../components/Card';
import { Alert, AlertTitle, AlertDescription } from '../components/Alert';

export const ContactFormSample = () => {
  const formId = React.useId();
  const errorId = `${formId}-error`;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    subscribe: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, subscribe: checked }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, subject: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setSubmitted(false);
      setError('Please fill in all required fields');
      return;
    }

    // Success simulation
    setSubmitted(true);
    setError('');
  };

  return (
    <Box noBorder>
      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
          <CardDescription>
            Fill in the form below to get in touch with our team
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert theme="red">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription id={errorId}>{error}</AlertDescription>
            </Alert>
          )}

          {submitted && (
            <Alert theme="green">
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>
                Your message has been sent successfully!
              </AlertDescription>
            </Alert>
          )}

          <Form id={formId} onSubmit={handleSubmit}>
            <div>
              <Label htmlFor={`${formId}-name`}>Name *</Label>
              <Input
                id={`${formId}-name`}
                aria-required="true"
                aria-invalid={!!error && !formData.name}
                aria-describedby={error && !formData.name ? errorId : undefined}
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div>
              <Label htmlFor={`${formId}-email`}>Email *</Label>
              <Input
                id={`${formId}-email`}
                aria-required="true"
                aria-invalid={!!error && !formData.email}
                aria-describedby={error && !formData.email ? errorId : undefined}
                name="email"
                autoComplete="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email address"
              />
            </div>

            <div>
              <Label htmlFor={`${formId}-subject`}>Subject *</Label>
              <Select
                value={formData.subject}
                onValueChange={handleSelectChange}
              >
                <SelectTrigger
                  id={`${formId}-subject`}
                  aria-required="true"
                  aria-invalid={!!error && !formData.subject}
                  aria-describedby={error && !formData.subject ? errorId : undefined}
                >
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Inquiry</SelectItem>
                  <SelectItem value="support">Technical Support</SelectItem>
                  <SelectItem value="feedback">Feedback</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor={`${formId}-message`}>Message *</Label>
              <Textarea
                id={`${formId}-message`}
                aria-required="true"
                aria-invalid={!!error && !formData.message}
                aria-describedby={error && !formData.message ? errorId : undefined}
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
              />
            </div>
            <div>
              <Checkbox
                id={`${formId}-subscribe`}
                checked={formData.subscribe}
                onCheckedChange={handleCheckboxChange}
              />
              <Label htmlFor={`${formId}-subscribe`}>Subscribe to our newsletter</Label>
            </div>
          </Form>
        </CardContent>
        <CardFooter data-mondrian-contact-actions="">
          <Button theme="blue" type="submit" form={formId}>
            Send Message
          </Button>
          <Button
            theme="neutral"
            type="button"
            onClick={() => {
              setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
                subscribe: false,
              });
              setSubmitted(false);
              setError('');
            }}
          >
            Reset
          </Button>
        </CardFooter>
      </Card>
    </Box>
  );
};
