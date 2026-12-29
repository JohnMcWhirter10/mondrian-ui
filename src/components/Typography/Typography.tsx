import * as React from 'react';
import { HeadingProps, TextProps } from './Typography.types';
import './Typography.css';

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ level = 2, as, theme = 'neutral', size, index, rule = true, children, ...props }, ref) => {
    const tag: string = as ?? `h${level}`;
    const headingClassName = [
      'mondrian-heading',
      `mondrian-heading-${level}`,
      `mondrian-heading-${theme}`,
      size && `mondrian-heading-${size}`,
      !rule && 'mondrian-heading-no-rule',
    ].filter(Boolean).join(' ');

    return React.createElement(
      tag,
      { ref, className: headingClassName, ...props },
      index == null ? children : (
        <>
          <span className="mondrian-heading-index" aria-hidden="true">{index}</span>
          {children}
        </>
      )
    );
  }
);

Heading.displayName = 'Heading';

const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ as = 'p', size = 'small', variant, children, ...props }, ref) => {
    const textClassName = [
      'mondrian-text',
      `mondrian-text-${size}`,
      variant && `mondrian-text-${variant}`,
    ].filter(Boolean).join(' ');

    return React.createElement(
      as,
      { ref, className: textClassName, ...props },
      children
    );
  }
);

Text.displayName = 'Text';

export { Heading, Text };
