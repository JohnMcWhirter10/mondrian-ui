import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import { PLANE_THEMES, itAppliesThemeClasses } from '../../test-utils';
import { Timeline, TimelineItem } from './Timeline';

itAppliesThemeClasses({
  themes: PLANE_THEMES,
  defaultTheme: 'blue',
  render: (theme) => <Timeline theme={theme} />,
  classFor: (theme) => `mondrian-timeline-${theme}`,
});

test('keeps caller order and labels only machine-readable dates with time', () => {
  const list = createRef<HTMLOListElement>();
  const item = createRef<HTMLLIElement>();
  render(
    <Timeline ref={list} aria-label="Career">
      <TimelineItem ref={item} id="studio" date="May 2025" dateTime="2025-05">
        <h3>Studio lead</h3>
        <a href="#project">Project</a>
      </TimelineItem>
      <TimelineItem date="2020–2024">Designer</TimelineItem>
      <TimelineItem date="Now">Independent</TimelineItem>
    </Timeline>
  );
  const history = screen.getByRole('list', { name: 'Career' });
  expect(history.tagName).toBe('OL');
  expect(list.current).toBe(history);
  const rows = within(history).getAllByRole('listitem');
  expect(rows.map((row) => row.tagName)).toEqual(['LI', 'LI', 'LI']);
  expect(rows[0]).toBe(item.current);
  expect(rows[0]).toHaveAttribute('id', 'studio');
  expect(within(rows[0]).getByRole('heading', { level: 3 })).toHaveTextContent('Studio lead');
  expect(within(rows[0]).getByRole('link')).toHaveAttribute('href', '#project');
  expect(history.querySelectorAll('time')).toHaveLength(1);
  expect(within(rows[0]).getByText('May 2025')).toHaveAttribute('datetime', '2025-05');
  expect(rows[1]).toHaveTextContent('2020–2024');
  expect(rows[2]).toHaveTextContent('Independent');
});
