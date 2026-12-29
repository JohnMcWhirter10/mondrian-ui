import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link } from './Link';

test('renders a native inline link that stays in the current tab by default', async () => {
  const user = userEvent.setup();
  render(<p>See <Link href="#work">my work</Link>.</p>);
  const link = screen.getByRole('link', { name: 'my work' });
  expect(link).toHaveAttribute('href', '#work');
  expect(link).not.toHaveAttribute('target');
  expect(link).not.toHaveAttribute('rel');
  await user.tab();
  expect(link).toHaveFocus();
});

test('external links announce the new tab and preserve additional rel tokens', () => {
  render(<Link external href="https://example.org" rel="author">Studio</Link>);
  const link = screen.getByRole('link', { name: 'Studio', description: 'Opens in a new tab' });
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'author noopener noreferrer');
});

test('external hints preserve explicit names and wrapper and child descriptions', () => {
  render(
    <>
      <span id="context">Design</span>
      <span id="detail">Archive</span>
      <Link external href="/studio" aria-label="Our studio" aria-describedby="context">Studio</Link>
      <Link external asChild aria-describedby="context">
        <a href="/work" aria-labelledby="detail" aria-describedby="detail">Work</a>
      </Link>
    </>
  );
  expect(screen.getByRole('link', { name: 'Our studio' })).toHaveAccessibleDescription(
    'Design Opens in a new tab'
  );
  expect(screen.getByRole('link', { name: 'Archive' })).toHaveAccessibleDescription(
    'Design Archive Opens in a new tab'
  );
});

test('asChild keeps one anchor, its destination, ref and click handler', async () => {
  const user = userEvent.setup();
  const ref = React.createRef<HTMLAnchorElement>();
  const click = jest.fn((event: React.MouseEvent) => event.preventDefault());
  render(
    <Link asChild external ref={ref}>
      <a href="https://example.org" target="_self" rel="author" onClick={click}>Portfolio</a>
    </Link>
  );
  const link = screen.getByRole('link', { name: 'Portfolio', description: 'Opens in a new tab' });
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(link).toHaveClass('mondrian-link');
  expect(ref.current).toBe(link);
  expect(link).toHaveAttribute('href', 'https://example.org');
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'author noopener noreferrer');
  await user.click(link);
  expect(click).toHaveBeenCalledTimes(1);
});
