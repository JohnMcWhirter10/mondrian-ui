import * as fs from 'fs';
import * as path from 'path';
import { render, screen } from '@testing-library/react';
import {
  PLANE_THEMES,
  itAppliesThemeClasses,
  itForwardsRef,
  itPassesThroughAttributes,
} from '../../test-utils';
import { Grid, GridItem } from './index';

describe('Grid', () => {
  test('renders a grid with 12 equal columns and no gap by default', () => {
    render(<Grid data-testid="grid">content</Grid>);

    const grid = screen.getByTestId('grid');
    expect(grid.tagName).toBe('DIV');
    expect(grid).toHaveClass('mondrian-grid');
    expect(grid).toHaveClass('mondrian-grid-gap-none');
    expect(grid.style.gridTemplateColumns).toBe('repeat(12, minmax(0, 1fr))');
  });

  test('applies numeric and string columns', () => {
    const { rerender } = render(<Grid data-testid="grid" columns={3} />);
    expect(screen.getByTestId('grid').style.gridTemplateColumns).toBe(
      'repeat(3, minmax(0, 1fr))'
    );

    rerender(<Grid data-testid="grid" columns="2fr 1fr" />);
    expect(screen.getByTestId('grid').style.gridTemplateColumns).toBe(
      '2fr 1fr'
    );
  });

  test('responsive columns use attributes without inline styles and reset on mode changes', () => {
    const { rerender } = render(
      <Grid data-testid="grid" columns={{ base: 1, md: 2, lg: 3 }} lines gap="large" />
    );
    const grid = screen.getByTestId('grid');
    expect(grid).not.toHaveAttribute('style');
    expect(grid).toHaveAttribute('data-cols-base', '1');
    expect(grid).toHaveAttribute('data-cols-md', '2');
    expect(grid).toHaveAttribute('data-cols-lg', '3');
    expect(grid).toHaveClass('mondrian-grid-gap-none');

    rerender(<Grid data-testid="grid" columns={{ base: 2, lg: 6 }} />);
    expect(grid).not.toHaveAttribute('data-cols-md');
    expect(grid).toHaveAttribute('data-cols-lg', '6');
    rerender(<Grid data-testid="grid" columns="2fr 1fr" />);
    expect(grid).not.toHaveAttribute('data-cols-base');
    expect(grid).not.toHaveAttribute('data-cols-lg');
    expect(grid.style.gridTemplateColumns).toBe('2fr 1fr');
  });

  test('each breakpoint maps counts 1–6 to equal CSS tracks', () => {
    const css = fs.readFileSync(path.join(__dirname, 'Grid.css'), 'utf8');
    expect(css).toContain('repeat(var(--mondrian-grid-columns), minmax(0, 1fr))');
    for (const tier of ['base', 'md', 'lg']) {
      for (let count = 1; count <= 6; count++) {
        expect(css).toContain(`[data-cols-${tier}='${count}'] { --mondrian-grid-columns: ${count}; }`);
      }
    }
  });

  test('applies gap classes', () => {
    const { rerender } = render(<Grid data-testid="grid" gap="small" />);
    expect(screen.getByTestId('grid')).toHaveClass('mondrian-grid-gap-small');

    rerender(<Grid data-testid="grid" gap="large" />);
    expect(screen.getByTestId('grid')).toHaveClass('mondrian-grid-gap-large');
  });

  test('GridItem spans columns and rows', () => {
    render(
      <GridItem data-testid="item" span={3} rowSpan={2}>
        x
      </GridItem>
    );

    const item = screen.getByTestId('item');
    expect(item).toHaveClass('mondrian-grid-item');
    expect(item.style.gridColumn).toBe('span 3 / span 3');
    expect(item.style.gridRow).toBe('span 2 / span 2');
  });

  test('GridItem has no span styles by default', () => {
    render(<GridItem data-testid="item">x</GridItem>);
    expect(screen.getByTestId('item').style.gridColumn).toBe('');
  });

  itForwardsRef<HTMLDivElement>({
    render: (ref) => <Grid ref={ref} />,
    tagName: 'DIV',
    className: 'mondrian-grid',
  });

  itForwardsRef<HTMLDivElement>({
    render: (ref) => <GridItem ref={ref}>x</GridItem>,
    tagName: 'DIV',
    className: 'mondrian-grid-item',
  });

  itPassesThroughAttributes({
    render: (props) => <Grid {...props} />,
  });

  test('lines are off by default and theme defaults to neutral', () => {
    render(<Grid data-testid="grid" />);
    const grid = screen.getByTestId('grid');
    expect(grid).not.toHaveClass('mondrian-grid-lines');
    expect(grid).toHaveClass('mondrian-grid-neutral');
  });

  test('lined layouts suppress gaps without changing unlined layouts', () => {
    const { rerender } = render(<Grid data-testid="grid" lines gap="large" />);
    const grid = screen.getByTestId('grid');
    expect(grid).toHaveClass('mondrian-grid-lines');
    expect(grid).toHaveClass('mondrian-grid-gap-none');
    expect(grid).not.toHaveClass('mondrian-grid-gap-large');
    rerender(<Grid data-testid="grid" gap="large" />);
    expect(grid).toHaveClass('mondrian-grid-gap-large');
  });

  test('lined items match Table padding, type and first-cell contrast', () => {
    const css = fs.readFileSync(path.join(__dirname, 'Grid.css'), 'utf8');
    const table = fs.readFileSync(path.join(__dirname, '../Table/Table.css'), 'utf8');
    const cell = css.split('.mondrian-grid-lines > .mondrian-grid-item {')[1].split('}')[0];
    const padding = table.split('.mondrian-table-cell {')[1].match(/padding:[^;]+;/)?.[0];
    expect(cell.replace(/\s+/g, ' ')).toContain(padding?.replace(/\s+/g, ' '));
    expect(cell).toContain('font-size: var(--mondrian-font-size-small)');
    const first = css.split('.mondrian-grid-item:first-child {')[1].split('}')[0];
    expect(first).toContain('background-color: var(--mondrian-grid-plane)');
    expect(first).toContain('color: var(--mondrian-grid-on-plane)');
  });

  test('untyped styling props cannot replace internal columns or spans', () => {
    const props = { title: 'layout', className: 'custom' };
    render(
      // @ts-expect-error Grid owns its layout, including for untyped callers.
      <Grid {...props} style={{ padding: 0 }} columns={2} data-testid="grid">
        {/* @ts-expect-error GridItem owns its span styles. */}
        <GridItem {...props} style={{ padding: 0 }} span={2}>Item</GridItem>
      </Grid>
    );
    const grid = screen.getByTestId('grid');
    const item = screen.getByText('Item');
    expect(grid.style.gridTemplateColumns).toBe('repeat(2, minmax(0, 1fr))');
    expect(item.style.gridColumn).toBe('span 2 / span 2');
    for (const el of [grid, item]) {
      expect(el.style.padding).toBe('');
      expect(el).not.toHaveClass('custom');
    }
  });

  itAppliesThemeClasses({
    themes: PLANE_THEMES,
    defaultTheme: 'neutral',
    render: (theme) => <Grid theme={theme} />,
    classFor: (theme) => `mondrian-grid-${theme}`,
  });
});
