import { execFileSync } from 'child_process';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import * as publicApi from '../components';

const root = join(__dirname, '../..');
const components = join(root, 'src/components');
const folders = readdirSync(components, { withFileTypes: true }).filter((d) =>
  d.isDirectory()
);

function read(file: string) {
  if (!existsSync(file)) throw new Error(`Missing ${file}`);
  return readFileSync(file, 'utf8');
}

test('AGENTS.md maps every tracked top-level folder', () => {
  const guide = read(join(root, 'AGENTS.md'));
  const files = execFileSync('git', ['ls-files'], {
    cwd: root,
    encoding: 'utf8',
  });
  const dirs = files
    .split('\n')
    .filter((f) => f.includes('/'))
    .map((f) => f.split('/')[0]);
  for (const dir of new Set(dirs)) expect(guide).toContain(`${dir}/`);
});

test.each(folders)(
  '$name: files, exports, docs and stories',
  async ({ name }) => {
    const dir = join(components, name);
    const file = (suffix: string) => read(join(dir, suffix));
    // Icons share one type and gallery; each drawing has its own TSX file.
    const icons = name === 'icons';
    const source = file(icons ? 'Square.tsx' : `${name}.tsx`);
    file(icons ? 'icon.types.ts' : `${name}.types.ts`);
    file(`${name}.test.tsx`);
    file('index.ts');
    // Radix hides VisuallyHidden; SVG rectangles need no stylesheet.
    const css = icons || name === 'VisuallyHidden' ? '' : file(`${name}.css`);
    const stories = file(icons ? 'Icons.stories.tsx' : `${name}.stories.tsx`);
    if (!/tags:\s*\[\s*['"]autodocs['"]/.test(stories))
      throw new Error(`${name}: missing autodocs tag`);
    if (!/export const Default\b/.test(stories))
      throw new Error(`${name}: missing Default story`);
    if (
      !/export const Dark\b[^;]*globals:\s*\{\s*mode:\s*['"]dark['"]/.test(
        stories
      )
    )
      throw new Error(`${name}: missing Dark story with dark mode`);

    const local = await import(dir);
    const exports = Object.keys(local).filter((key) => key !== 'default');
    if (!exports.length) throw new Error(`${name}: index.ts exports nothing`);
    for (const key of exports)
      expect(publicApi).toHaveProperty(key, local[key]);

    const header =
      /^(?:['"]use client['"];\s*)?(?:import [^;]+;\s*)*\/\*\*?\s*\S/;
    if (![css, source].some((text) => header.test(text.trim()))) {
      if (!file('README.md').trim()) throw new Error(`${name}: empty README`);
    }
  }
);
