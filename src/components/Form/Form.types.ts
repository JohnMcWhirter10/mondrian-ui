import * as React from 'react';

/**
 * Form props (excluding className and style). Layout only: it adds no label props and
 * does not manage validation.
 */
export type FormProps = Omit<
  React.FormHTMLAttributes<HTMLFormElement>,
  'className' | 'style'
>;
