import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../themes';
import { EditorSample } from './Editor';

function setup(state?: React.ComponentProps<typeof EditorSample>['state']) {
  render(
    <ThemeProvider>
      <EditorSample state={state} />
    </ThemeProvider>
  );
  return userEvent.setup();
}

test('editing the headline updates the poster in place', async () => {
  const user = setup();
  const headline = screen.getByRole('textbox', { name: 'Headline' });
  await user.clear(headline);
  await user.type(headline, 'New voices');
  expect(
    screen.getByRole('figure', { name: 'Poster preview' })
  ).toHaveTextContent('New voices');
});
test('type controls share the same size and alignment as the preview', async () => {
  const user = setup();
  const title = screen.getByText('Open studio');
  await user.click(screen.getByRole('button', { name: 'Increase size' }));
  const size = screen.getByRole('slider', { name: 'Type size' });
  expect(size).toHaveAttribute('aria-valuenow', '52');
  size.focus();
  await user.keyboard('{Home}');
  expect(title).toHaveStyle({ fontSize: '24px' });
  expect(screen.getByRole('button', { name: 'Decrease size' })).toBeDisabled();
  await user.click(screen.getByRole('radio', { name: 'Right' }));
  expect(title).toHaveStyle({ textAlign: 'right' });
  await user.click(screen.getByRole('button', { name: 'Bold' }));
  expect(title).toHaveStyle({ fontWeight: '400' });
});
test('the artwork tab recolors the poster and the splitter changes its proportions', async () => {
  const user = setup();
  await user.click(screen.getByRole('tab', { name: 'Art' }));
  await user.click(screen.getByRole('radio', { name: 'Yellow' }));
  expect(
    screen.getByRole('img', { name: 'Geometric print, yellow accent' })
  ).toBeInTheDocument();
  const split = screen.getByRole('separator', { name: 'Artwork height' });
  split.focus();
  await user.keyboard('{ArrowDown}');
  expect(split).toHaveAttribute('aria-valuenow', '62');
});
test('headline presets, the menubar and the context menu edit one document', async () => {
  const user = setup();
  await user.click(screen.getByRole('button', { name: 'Headlines' }));
  await user.click(
    await screen.findByRole('menuitem', { name: 'Night school' })
  );
  await user.click(screen.getByRole('menuitem', { name: 'Case' }));
  await user.click(await screen.findByRole('menuitem', { name: 'Uppercase' }));
  expect(screen.getByRole('textbox')).toHaveValue('NIGHT SCHOOL');
  await user.pointer({
    target: screen.getByRole('figure'),
    keys: '[MouseRight]',
  });
  await user.click(await screen.findByRole('menuitem', { name: 'Lowercase' }));
  expect(screen.getByRole('textbox')).toHaveValue('night school');
});
test('help explains keyboard resizing and reset only discards edits on confirmation', async () => {
  const user = setup();
  await user.click(screen.getByRole('button', { name: 'Help' }));
  expect(await screen.findByRole('dialog')).toHaveTextContent('ArrowDown');
  await user.keyboard('{Escape}');
  await user.clear(screen.getByRole('textbox'));
  screen.getByRole('separator', { name: 'Artwork height' }).focus();
  await user.keyboard('{Home}');
  const reset = screen.getByRole('button', { name: 'Reset poster' });
  await user.click(reset);
  await user.click(await screen.findByRole('button', { name: 'Cancel' }));
  expect(screen.getByRole('textbox')).toHaveValue('');
  await user.click(reset);
  await user.click(
    await screen.findByRole('button', { name: 'Discard edits' })
  );
  expect(screen.getByRole('textbox')).toHaveValue('Open studio');
  expect(
    screen.getByRole('separator', { name: 'Artwork height' })
  ).toHaveAttribute('aria-valuenow', '60');
});
test('keyboard users can page through assets and apply a poster preset', async () => {
  const user = setup();
  await user.click(screen.getByRole('tab', { name: 'Type' }));
  await user.keyboard('{End}');
  const presets = await screen.findByRole('table', { name: 'Poster presets' });
  expect(presets).toHaveClass('mondrian-table-neutral');
  expect(presets).toHaveTextContent('Open studio');
  await user.tab();
  await user.tab();
  expect(screen.getByRole('button', { name: 'Use Open studio' })).toHaveFocus();
  for (let i = 0; i < 4; i++) await user.tab();
  expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(
    screen.getByRole('table', { name: 'Poster presets' })
  ).not.toHaveTextContent('Open studio');
  expect(screen.getByRole('button', { name: 'Use Film night' })).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('figure')).toHaveTextContent('Film night');
  expect(screen.getByRole('img')).toHaveAccessibleName(
    'Geometric print, blue accent'
  );
  for (let i = 0; i < 4; i++) await user.tab();
  expect(screen.getByRole('button', { name: 'Previous' })).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('button', { name: 'Use Open studio' })).toHaveFocus();
});
test('loading presets leaves the poster available', () => {
  setup('loading');
  expect(screen.getByText('Loading presets')).toBeVisible();
  expect(
    screen.getByRole('status', { name: 'Loading presets' })
  ).toBeInTheDocument();
  expect(screen.getByRole('figure')).toHaveTextContent('Open studio');
});
test('an empty library explains the missing presets', () => {
  setup('empty');
  expect(
    screen.getByRole('heading', { name: 'No presets yet' })
  ).toBeInTheDocument();
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
});
test('the export snapshot shows progress for the print job', () => {
  setup('exporting');
  expect(
    screen.getByRole('progressbar', { name: 'Exporting poster.pdf' })
  ).toHaveAttribute('aria-valuenow', '65');
});
