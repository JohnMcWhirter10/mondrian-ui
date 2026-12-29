import { cloneElement, useId } from 'react';
import { Label } from '../Label';
import type { FieldProps } from './Field.types';
import './Field.css';

/**
 * <Field id="email" label="Email" hint="Work address"><Input type="email" /></Field>
 * Register the control directly. Field adds relationships, not validation or
 * focus management. Errors are descriptions, not a second live announcement.
 */
export function Field({ id, label, hint, error, children }: FieldProps) {
  const prefix = useId();
  const controlId = children.props.id ?? id;
  const hintId = `${prefix}-hint`;
  const errorId = `${prefix}-error`;
  const describedBy = [children.props['aria-describedby'], hint && hintId, error && errorId]
    .filter(Boolean).join(' ');

  return (
    <div className="mondrian-field">
      <Label htmlFor={controlId}>{label}</Label>
      {cloneElement(children, {
        id: controlId,
        'aria-describedby': describedBy || undefined,
        'aria-invalid': error ? true : children.props['aria-invalid'],
      })}
      {hint && <span id={hintId} className="mondrian-field-hint">{hint}</span>}
      {error && <strong id={errorId} className="mondrian-field-error">{error}</strong>}
    </div>
  );
}
