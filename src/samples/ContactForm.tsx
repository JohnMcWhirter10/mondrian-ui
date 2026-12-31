import React, { useState } from 'react';
import { Box } from '../components/Box';
import './ContactForm.css';
import { Combobox } from '../components/Combobox';
import { DateField } from '../components/DateField';
import { TimeField } from '../components/TimeField';
import { InputGroup, InputGroupInput, InputGroupSlot } from '../components/InputGroup';
import { RadioGroup, RadioItem } from '../components/Radio';
import { Toggle } from '../components/Toggle';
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

const teams = [
  { value: 'sales', label: 'Sales' },
  { value: 'support', label: 'Technical support' },
  { value: 'training', label: 'Training' },
];

function MeetingPreferences({ formId }: { formId: string }) {
  const [team, setTeam] = useState('');
  const [invalidDuration, setInvalidDuration] = useState(false);
  const minutesId = `${formId}-minutes`;
  const durationErrorId = `${formId}-duration-error`;

  return (
    <fieldset className="mondrian-contact-meeting">
      <legend>Meeting preferences (optional)</legend>
      <div>
        <Label htmlFor={`${formId}-team`}>Meeting team</Label>
        <Combobox
          id={`${formId}-team`}
          options={teams}
          value={team}
          onValueChange={setTeam}
          placeholder="Search teams"
        />
        <input type="hidden" name="team" value={team} />
      </div>
      <div>
        <Label htmlFor={`${formId}-date`}>Preferred date</Label>
        <DateField id={`${formId}-date`} name="date" />
      </div>
      <div>
        <Label htmlFor={`${formId}-time`}>Preferred time (UTC)</Label>
        <TimeField id={`${formId}-time`} name="time" />
      </div>
      <div>
        <Label htmlFor={`${formId}-duration`}>Duration</Label>
        <InputGroup>
          <InputGroupInput
            id={`${formId}-duration`}
            name="duration"
            type="number"
            min={1}
            aria-invalid={invalidDuration}
            aria-describedby={invalidDuration ? `${minutesId} ${durationErrorId}` : minutesId}
            onInvalid={() => setInvalidDuration(true)}
            onChange={(event) => setInvalidDuration(!event.currentTarget.validity.valid)}
          />
          <InputGroupSlot side="end" id={minutesId}>minutes</InputGroupSlot>
        </InputGroup>
        {invalidDuration && (
          <div id={durationErrorId} role="alert">
            Enter a positive whole number or leave blank.
          </div>
        )}
      </div>
      <div>
        <span id={`${formId}-format`}>Meeting format</span>
        <RadioGroup name="format" aria-labelledby={`${formId}-format`}>
          <div className="mondrian-contact-choice">
            <RadioItem id={`${formId}-video`} value="video" />
            <Label htmlFor={`${formId}-video`}>Video call</Label>
          </div>
          <div className="mondrian-contact-choice">
            <RadioItem id={`${formId}-person`} value="in-person" />
            <Label htmlFor={`${formId}-person`}>In person</Label>
          </div>
        </RadioGroup>
      </div>
    </fieldset>
  );
}

export const ContactFormSample = () => {
  const [meeting, setMeeting] = useState(false);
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

          <Form id={formId} onSubmit={handleSubmit} onInvalid={() => setSubmitted(false)}>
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
            <div className="mondrian-contact-choice">
              <Toggle
                id={`${formId}-meeting`}
                name="meeting"
                checked={meeting}
                onCheckedChange={setMeeting}
              />
              <Label htmlFor={`${formId}-meeting`}>Request a meeting</Label>
            </div>
            {meeting && (
              <div className="mondrian-contact-scheduling">
                <MeetingPreferences formId={formId} />
              </div>
            )}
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
              setMeeting(false);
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
