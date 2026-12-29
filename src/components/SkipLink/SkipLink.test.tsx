import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SkipLink } from './SkipLink';

test('the first Tab reaches the skip link before navigation', async () => {
  const user = userEvent.setup();
  render(
    <>
      <SkipLink href="#content" />
      <nav><a href="#home">Home</a></nav>
      <main id="content" tabIndex={-1}>Content</main>
    </>
  );
  const link = screen.getByRole('link', { name: 'Skip to main content' });
  expect(link).toHaveAttribute('href', `#${screen.getByRole('main').id}`);
  await user.tab();
  expect(link).toHaveFocus();
});

test('preserves the label, fragment, id and native anchor ref', () => {
  const ref = React.createRef<HTMLAnchorElement>();
  render(<SkipLink ref={ref} id="skip" href="#article">Skip to article</SkipLink>);
  const link = screen.getByRole('link', { name: 'Skip to article' });
  expect(ref.current).toBe(link);
  expect(link).toHaveAttribute('href', '#article');
  expect(link).toHaveAttribute('id', 'skip');
});
