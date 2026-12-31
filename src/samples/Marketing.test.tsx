import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MarketingSample } from './Marketing';

test('workshop navigation stays within each sample instance', () => {
  render(
    <>
      <MarketingSample />
      <MarketingSample />
    </>
  );
  const mains = screen.getAllByRole('main');
  expect(mains[0].id).not.toBe(mains[1].id);
  screen
    .getAllByRole('link', { name: 'Skip to main content' })
    .forEach((link, index) => {
      expect(link).toHaveAttribute('href', `#${mains[index].id}`);
    });
  mains.forEach((main) => {
    const page = within(main);
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Print your own poster'
    );
    const schedule = page.getByRole('heading', { name: 'Schedule' });
    expect(
      screen
        .getAllByRole('link', { name: 'Schedule' })
        .some((link) => link.getAttribute('href') === `#${schedule.id}`)
    ).toBe(true);
  });
});

test('visitors can reveal materials and switch between questions', async () => {
  const user = userEvent.setup();
  render(<MarketingSample />);
  const materials = screen.getByRole('button', { name: 'What we supply' });
  expect(materials).toHaveAttribute('aria-expanded', 'false');
  await user.click(materials);
  expect(screen.getByText(/Water-based inks/)).toBeVisible();
  const experience = screen.getByRole('button', {
    name: 'Do I need experience?',
  });
  await user.click(experience);
  expect(screen.getByText(/No prior printing/)).toBeVisible();
  await user.click(
    screen.getByRole('button', { name: 'Is the studio accessible?' })
  );
  expect(experience).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getByText(/step-free/)).toBeVisible();
});

test('visitors can preview the schedule and dismiss directions by keyboard', async () => {
  const user = userEvent.setup();
  render(<MarketingSample />);
  const preview = screen.getByRole('link', { name: 'See the schedule' });
  await user.hover(preview);
  expect(await screen.findByText(/Arrive ten minutes early/)).toBeVisible();
  await user.unhover(preview);
  const visit = screen.getByRole('button', { name: 'Plan your visit' });
  await user.click(visit);
  expect(
    await screen.findByRole('dialog', { name: 'Visit Block Press' })
  ).toHaveTextContent('18 Mill Lane');
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await waitFor(() => expect(visit).toHaveFocus());
});

test('Escape restores Menu after resize interrupted a previous section choice', async () => {
  const user = userEvent.setup();
  const query = {
    ...window.matchMedia(''),
    matches: false,
    removeEventListener: jest.fn().mockImplementationOnce(() => {
      query.matches = true;
    }),
  };
  const media = jest.spyOn(window, 'matchMedia').mockReturnValue(query);
  try {
    render(<MarketingSample />);
    const trigger = screen.getByRole('button', { name: 'Menu' });
    const main = screen.getByRole('main');
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'Questions' }));
    await waitFor(() => expect(main).toHaveFocus());
    query.matches = false;
    await user.click(trigger);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
  } finally {
    media.mockRestore();
  }
});

test('mobile navigation transfers focus to the chosen section', async () => {
  const user = userEvent.setup();
  render(<MarketingSample />);
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  const menu = within(await screen.findByRole('dialog', { name: 'Menu' }));
  await user.click(menu.getByRole('button', { name: 'Questions' }));
  await waitFor(() =>
    expect(screen.getByRole('heading', { name: 'Questions' })).toHaveFocus()
  );
});
