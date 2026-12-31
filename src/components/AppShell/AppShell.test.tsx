import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppShell } from './AppShell';
import { Default } from './AppShell.stories';

const shell = (
  <AppShell
    mainId="work"
    header="Studio"
    rail={<aside>Desktop</aside>}
    tabletNav={<nav>Tablet</nav>}
    mobileNav={<a href="#work">Projects</a>}
  >
    <button>View project</button>
  </AppShell>
);

afterEach(() => jest.restoreAllMocks());

test('keeps the skip destination and landmarks independent of viewport detection', () => {
  const media = jest.spyOn(window, 'matchMedia');
  render(shell);
  expect(media).not.toHaveBeenCalled();
  expect(screen.getByRole('banner')).toHaveTextContent('Studio');
  expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#work');
  expect(screen.getByRole('main')).toHaveAttribute('id', 'work');
  expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1');
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('lets the host hand focus to a section after ordinary drawer dismissal', async () => {
  const user = userEvent.setup();
  render(
    <AppShell {...shell.props} onMobileCloseAutoFocus={(event: Event) => {
      event.preventDefault();
      document.getElementById('work')?.focus();
    }} />
  );
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  await user.click(screen.getByRole('button', { name: 'Close' }));
  await waitFor(() => expect(screen.getByRole('main')).toHaveFocus());
});

// Browser regression (AppShell → Default, Drawer closed):
// 767 → 768: focus Menu. 768 → 767 and 1023 → 1024: focus tablet Prints.
// 1024 → 1023: focus rail Prints. Each resize must focus main, then Tab → View prints.
// Repeat with View prints focused: it must keep focus across all four resizes.
test.each(['mobile', 'tablet', 'rail'])('recovers focus only when %s navigation disappears', async (branch) => {
  const user = userEvent.setup();
  const { container } = render(
    <AppShell {...shell.props} rail={<a href="#work">Desktop</a>} tabletNav={<a href="#work">Tablet</a>} />
  );
  const nav = container.querySelector<HTMLElement>(`.mondrian-app-shell-${branch}`)!;
  const control = nav.querySelector<HTMLElement>('button, a')!;
  const main = screen.getByRole('main');
  control.focus();
  control.blur();
  expect(main).not.toHaveFocus();

  // jsdom does not dispatch the blur caused by display: none in browsers.
  control.focus();
  nav.style.display = 'none';
  control.blur();
  expect(main).toHaveFocus();
  await user.tab();
  expect(screen.getByRole('button', { name: 'View project' })).toHaveFocus();
});

test('Escape restores the mobile trigger', async () => {
  const user = userEvent.setup();
  render(shell);
  const trigger = screen.getByRole('button', { name: 'Menu' });
  await user.click(trigger);
  expect(screen.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await user.keyboard('{Escape}');
  await waitFor(() => expect(trigger).toHaveFocus());
});

test('Escape focuses main if the viewport widens after listener cleanup but before autofocus', async () => {
  const user = userEvent.setup();
  const query = {
    ...window.matchMedia(''),
    matches: false,
    removeEventListener: () => { query.matches = true; },
  };
  jest.spyOn(window, 'matchMedia').mockReturnValue(query);
  const onMobileCloseAutoFocus = jest.fn();
  render(<AppShell {...shell.props} onMobileCloseAutoFocus={onMobileCloseAutoFocus} />);
  const main = screen.getByRole('main');
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  await user.keyboard('{Escape}');
  await waitFor(() => expect(main).toHaveFocus());
  expect(onMobileCloseAutoFocus).not.toHaveBeenCalled();
});

test('the story restores the trigger on Escape after widening interrupts mobile navigation', async () => {
  const user = userEvent.setup();
  const query = {
    ...window.matchMedia(''),
    matches: false,
    removeEventListener: jest.fn().mockImplementationOnce(() => { query.matches = true; }),
  };
  jest.spyOn(window, 'matchMedia').mockReturnValue(query);
  const Example = Default.render as React.FC;
  render(<Example />);
  const trigger = screen.getByRole('button', { name: 'Menu' });
  const main = screen.getByRole('main');
  await user.click(trigger);
  await user.click(screen.getByRole('link', { name: /Exhibitions/ }));
  await waitFor(() => expect(main).toHaveFocus());

  query.matches = false;
  await user.click(trigger);
  await user.keyboard('{Escape}');
  await waitFor(() => expect(trigger).toHaveFocus());
});

test('leaving mobile closes the portal, releases focus and removes its listener', async () => {
  const user = userEvent.setup();
  const subscribe = jest.fn();
  const unsubscribe = jest.fn();
  const query = { ...window.matchMedia(''), addEventListener: subscribe, removeEventListener: unsubscribe };
  const media = jest.spyOn(window, 'matchMedia').mockReturnValue(query);
  const onMobileCloseAutoFocus = jest.fn();
  render(<AppShell {...shell.props} onMobileCloseAutoFocus={onMobileCloseAutoFocus} />);
  const main = screen.getByRole('main');
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  expect(media).toHaveBeenCalledWith('(min-width: 48rem)');
  expect(subscribe).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('dialog')).toBeVisible();
  const change = subscribe.mock.calls[0][1];
  act(() => {
    query.matches = true;
    change(query);
  });
  await waitFor(() => expect(main).toHaveFocus());
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(onMobileCloseAutoFocus).not.toHaveBeenCalled();
  expect(unsubscribe).toHaveBeenCalledWith('change', change);
  await user.tab();
  expect(screen.getByRole('button', { name: 'View project' })).toHaveFocus();
});
