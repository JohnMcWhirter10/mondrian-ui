import { readFileSync } from 'fs';
import { join } from 'path';

const css = (name: string) =>
  readFileSync(join(__dirname, '../components', name, `${name}.css`), 'utf8');

test.each([
  'Badge', 'Kbd', 'Avatar', 'Empty', 'Loader', 'Progress', 'Skeleton',
  'Separator', 'ScrollArea', 'AspectRatio',
])('%s keeps rules at base or accent weight', (name) => {
  expect(css(name)).not.toContain('--mondrian-grid-width-heavy');
});

test('badges fit their labels instead of forcing a minimum width', () => {
  expect(css('Badge')).not.toContain('min-width:');
});

test('skeleton sweeps a solid plane and respects reduced motion', () => {
  expect(css('Skeleton')).not.toContain('gradient(');
  expect(css('Skeleton')).toMatch(/prefers-reduced-motion: reduce[^}]+animation: none/);
});
