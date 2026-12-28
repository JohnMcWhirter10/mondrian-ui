import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import type { ButtonProps } from './Button.types';
import './Button.css';

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { children, theme = 'blue', size = 'default', asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';

    // Compose the class name based on theme and size
    const buttonClassName = [
      'mondrian-button',
      `mondrian-button-${theme}`,
      size === 'xs' ? 'mondrian-button-xs' : '',
      size === 'sm' ? 'mondrian-button-sm' : '',
      size === 'lg' ? 'mondrian-button-lg' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <Comp ref={ref} className={buttonClassName} {...props}>
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button };
