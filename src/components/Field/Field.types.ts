import type { AriaAttributes, ReactElement, ReactNode } from 'react';

export interface FieldProps {
  /** Control ID. An explicit ID on the child takes precedence. */
  id: string;
  label: ReactNode;
  hint?: string;
  error?: string;
  /** One labelable control that forwards id and ARIA attributes. */
  children: ReactElement<AriaAttributes & { id?: string }>;
}
