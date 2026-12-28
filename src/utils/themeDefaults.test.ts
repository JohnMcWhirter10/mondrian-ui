import * as fs from 'fs';
import * as path from 'path';

test('theme defaults are blue except for documented roles', () => {
  const dir = path.resolve(__dirname, '../components');
  const exceptions: Record<string, string[]> = {};
  for (const name of fs.readdirSync(dir)) {
    const source = path.join(dir, name, `${name}.tsx`);
    if (!fs.existsSync(source)) continue;
    const code = fs.readFileSync(source, 'utf8');
    const defaults = [...code.matchAll(/[,{]\s*theme\s*=\s*['"](\w+)['"]\s*(?=[,}])/g)]
      .map((match) => match[1])
      .filter((theme) => theme !== 'blue');
    if (defaults.length) exceptions[name] = defaults;
  }
  expect(exceptions).toEqual({
    AlertDialog: ['red', 'red', 'neutral'], // Destructive content/action and safe cancel.
    Toast: ['yellow'], // Attention.
    DarkModeToggle: ['yellow'], // Highlight the mode switch.
    // Layout and text stay neutral.
    AspectRatio: ['neutral'],
    Box: ['neutral'],
    Breadcrumb: ['neutral'],
    Grid: ['neutral'],
    Kbd: ['neutral'],
    Separator: ['neutral'],
    Skeleton: ['neutral'],
    Typography: ['neutral'],
  });
});
