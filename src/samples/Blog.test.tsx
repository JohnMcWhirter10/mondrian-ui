import userEvent from '@testing-library/user-event';
import { render, screen, within } from '@testing-library/react';
import { BlogSample } from './Blog';

test('the post identifies its author and current breadcrumb', () => {
  render(<BlogSample />);
  const post = screen.getByRole('article', { name: 'The last train home' });
  expect(within(post).getByRole('heading', { level: 1 })).toHaveTextContent(
    'The last train home'
  );
  expect(post).toHaveTextContent('Mina Park');
  expect(
    within(post).getByText('MP').closest('[aria-hidden="true"]')
  ).toBeInTheDocument();
  const trail = screen.getByRole('navigation', { name: 'Breadcrumb' });
  expect(within(trail).getByText('The last train home')).toHaveAttribute(
    'aria-current',
    'page'
  );
});

test('comments pair each response with its reader and initials', () => {
  render(<BlogSample />);
  const comments = screen.getByRole('region', { name: 'Comments' });
  const replies = within(comments).getAllByRole('listitem');
  expect(replies).toHaveLength(2);
  expect(replies[0]).toHaveTextContent('Jo Bell');
  expect(replies[0]).toHaveTextContent('JB');
  expect(replies[0]).toHaveTextContent(/bus stop/);
  expect(replies[1]).toHaveTextContent('Sam Lee');
  expect(replies[1]).toHaveTextContent('SL');
  expect(replies[1]).toHaveTextContent(/first train/);
});

test('other blogs and breadcrumbs have no destinations or keyboard stops', async () => {
  const user = userEvent.setup();
  const { container } = render(<BlogSample />);
  const blogs = screen.getByRole('complementary', { name: 'Other blogs' });
  expect(within(blogs).getAllByRole('listitem')).toHaveLength(2);
  expect(blogs).toHaveTextContent('Street Type');
  expect(blogs).toHaveTextContent('Platform Notes');
  expect(container.querySelector('[href]')).toBeNull();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
  await user.tab();
  expect(document.body).toHaveFocus();
});
