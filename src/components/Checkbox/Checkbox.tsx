import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { CheckboxProps } from './Checkbox.types';
import { Check, Dash } from '../icons';
import './Checkbox.css';

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ theme = 'blue', size = 'default', ...props }, ref) => {
  // Compose class names
  const rootClassName = [
    'mondrian-checkbox-root',
    `mondrian-checkbox-${theme}`,
    size === 'sm' ? 'mondrian-checkbox-sm' : '',
    size === 'lg' ? 'mondrian-checkbox-lg' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const [uncontrolledChecked, setUncontrolledChecked] = React.useState(
    props.defaultChecked
  );
  const checked = props.checked ?? uncontrolledChecked;

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={rootClassName}
      {...props}
      onCheckedChange={(next) => {
        if (props.checked === undefined) setUncontrolledChecked(next);
        props.onCheckedChange?.(next);
      }}
    >
      <CheckboxPrimitive.Indicator className="mondrian-checkbox-indicator">
        {checked === 'indeterminate' ? <Dash /> : <Check />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});

Checkbox.displayName = 'Checkbox';

export { Checkbox };
