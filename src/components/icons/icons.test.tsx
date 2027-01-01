import { render } from '@testing-library/react';
import {
  Square,
  SquareAlert,
  MondrianRightArrow,
  MondrianLeftArrow,
  MondrianUpArrow,
  MondrianDownArrow,
  Plus,
  Dash,
  Check,
  Cross,
  Menu,
} from './index';

function steps(Icon: typeof MondrianLeftArrow, box = '24 16') {
  const { container } = render(<Icon size={20} />);
  const svg = container.querySelector('svg')!;
  expect(svg).toHaveAttribute('width', '20');
  expect(svg).toHaveAttribute('height', '20');
  expect(svg).toHaveAttribute('viewBox', `0 0 ${box}`);
  return Array.from(svg.querySelectorAll('rect'), rect => ({
    x: Number(rect.getAttribute('x')),
    y: Number(rect.getAttribute('y')),
    width: Number(rect.getAttribute('width')),
    height: Number(rect.getAttribute('height')),
  }));
}

test('horizontal arrows mirror aligned outer steps and a projecting middle step at 20px', () => {
  const left = steps(MondrianLeftArrow);
  const right = steps(MondrianRightArrow);
  expect(right).toEqual(left.map(step => ({ ...step, x: 24 - step.x - step.width })));
  expect(left).toHaveLength(3);
  const [top, middle, bottom] = left;
  expect(bottom).toEqual({ ...top, y: 16 - top.y - top.height });
  expect(middle.y + middle.height / 2).toBe(8);
  expect(top.x - middle.x).toBeGreaterThanOrEqual(8);
});

test('vertical arrows transpose the horizontal steps without clipping', () => {
  for (const [horizontal, vertical] of [[MondrianLeftArrow, MondrianUpArrow], [MondrianRightArrow, MondrianDownArrow]]) {
    expect(steps(vertical, '16 24')).toEqual(steps(horizontal).map(({ x, y, width, height }) =>
      ({ x: y, y: x, width: height, height: width })));
  }
});

test('Plus and Dash share a centered bar and keep the stem inside the canvas', () => {
  const [bar, stem] = steps(Plus, '24 24');
  expect(steps(Dash, '24 24')).toEqual([bar]);
  expect(bar.x + bar.width / 2).toBe(12);
  expect(bar.y + bar.height / 2).toBe(12);
  expect(stem).toEqual({ x: bar.y, y: bar.x, width: bar.height, height: bar.width });
  expect(stem.y).toBeGreaterThanOrEqual(1);
  expect(stem.y + stem.height).toBeLessThanOrEqual(23);
});

const icons = {
  Square,
  SquareAlert,
  MondrianRightArrow,
  MondrianLeftArrow,
  MondrianUpArrow,
  MondrianDownArrow,
  Plus,
  Dash,
  Check,
  Cross,
  Menu,
};

describe.each(Object.entries(icons))('%s icon', (_name, Icon) => {
  test('is aria-hidden by default and not focusable', () => {
    const { container } = render(<Icon />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
    expect(svg).not.toHaveAttribute('role');
    expect(svg?.querySelector('title')).toBeNull();
  });

  test('exposes an image with a name when title is given', () => {
    const { getByRole } = render(<Icon title="Status" />);
    const img = getByRole('img', { name: 'Status' });
    expect(img).not.toHaveAttribute('aria-hidden');
    expect(img.querySelector('title')).toHaveTextContent('Status');
  });

  test('is labelled by aria-label', () => {
    const { getByRole } = render(<Icon aria-label="Warning" />);
    expect(getByRole('img', { name: 'Warning' })).toBeInTheDocument();
  });

  test('draws with currentColor by default', () => {
    const { container } = render(<Icon />);
    const html = container.innerHTML;
    expect(html).toContain('currentColor');
    expect(html).not.toMatch(/#[0-9a-f]{3,6}/i);
  });
});
