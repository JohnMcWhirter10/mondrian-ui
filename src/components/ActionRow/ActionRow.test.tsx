import * as React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'fs';
import { join } from 'path';
import { Button } from '../Button';
import { ActionRow } from './ActionRow';

test('keeps native destinations and independent tab stops in source order', async () => {
  const user = userEvent.setup();
  const ref = React.createRef<HTMLDivElement>();
  render(
    <ActionRow ref={ref} id="actions">
      <Button asChild><a href="#work">Work</a></Button>
      <Button asChild><a href="#contact">Contact</a></Button>
    </ActionRow>
  );
  expect(ref.current).toHaveAttribute('id', 'actions');
  expect(ref.current).not.toHaveAttribute('role');
  for (const name of ['Work', 'Contact']) {
    const link = screen.getByRole('link', { name });
    expect(link).toHaveAttribute('href', `#${name.toLowerCase()}`);
    await user.tab();
    expect(link).toHaveFocus();
  }
});

test('wraps and stacks by available inline size, not viewport width', () => {
  const css = readFileSync(join(__dirname, 'ActionRow.css'), 'utf8');
  expect(css).toContain('container-type: inline-size');
  expect(css).toContain('flex-wrap: wrap');
  expect(css).toMatch(/@container \(max-width: 370px\)\s*\{\s*\.mondrian-action-row > \*\s*\{\s*flex-basis: 100%/);
});
