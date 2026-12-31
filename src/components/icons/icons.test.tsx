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

test('horizontal arrows mirror aligned outer steps and a projecting middle step at 20px', () => {
  function steps(Arrow: typeof MondrianLeftArrow) {
    const { container } = render(<Arrow size={20} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('width', '20');
    expect(svg).toHaveAttribute('height', '20');
    expect(svg).toHaveAttribute('viewBox', '0 0 24 16');
    return Array.from(svg.querySelectorAll('rect'), rect => ({
      x: Number(rect.getAttribute('x')),
      y: Number(rect.getAttribute('y')),
      width: Number(rect.getAttribute('width')),
      height: Number(rect.getAttribute('height')),
    }));
  }

  const left = steps(MondrianLeftArrow);
  const right = steps(MondrianRightArrow);
  expect(right).toEqual(left.map(step => ({ ...step, x: 24 - step.x - step.width })));
  expect(left).toHaveLength(3);
  const [top, middle, bottom] = left;
  expect(bottom).toEqual({ ...top, y: 16 - top.y - top.height });
  expect(middle.y + middle.height / 2).toBe(8);
  expect(top.x - middle.x).toBeGreaterThanOrEqual(8);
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
