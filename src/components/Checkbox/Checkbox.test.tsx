import { render, screen, fireEvent } from '@testing-library/react';
import {
  PLANE_THEMES_WITH_GREEN,
  itAppliesThemeClasses,
  itForwardsRef,
  itPassesThroughAttributes,
} from '../../test-utils';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  test('renders a checkbox with the default blue plane', () => {
    render(<Checkbox aria-label="Accept" />);
    const box = screen.getByRole('checkbox', { name: 'Accept' });
    expect(box).toHaveClass('mondrian-checkbox-root');
    expect(box).toHaveClass('mondrian-checkbox-blue');
    expect(box).toHaveAttribute('aria-checked', 'false');
  });

  test('applies size classes', () => {
    render(
      <>
        <Checkbox size="sm" aria-label="s" />
        <Checkbox size="lg" aria-label="l" />
      </>
    );
    expect(screen.getByLabelText('s')).toHaveClass('mondrian-checkbox-sm');
    expect(screen.getByLabelText('l')).toHaveClass('mondrian-checkbox-lg');
  });

  test('toggles state and renders the glyph only when checked', () => {
    render(<Checkbox aria-label="Accept" />);
    const box = screen.getByRole('checkbox');
    expect(box.querySelector('svg')).toBeNull();

    fireEvent.click(box);
    expect(box).toHaveAttribute('aria-checked', 'true');
    expect(box).toHaveAttribute('data-state', 'checked');
    expect(box.querySelector('svg')).not.toBeNull();
  });

  test('draws the stepped check when checked and a dash when indeterminate', () => {
    const { rerender } = render(<Checkbox aria-label="Accept" checked />);
    const check = screen.getByRole('checkbox').querySelectorAll('rect');
    expect(check).toHaveLength(5);

    rerender(<Checkbox aria-label="Accept" checked="indeterminate" />);
    const dash = screen.getByRole('checkbox').querySelectorAll('rect');
    expect(dash.length).not.toBe(5);
  });

  test('shows a dash for an uncontrolled mixed checkbox until toggled', () => {
    render(<Checkbox aria-label="Some" defaultChecked="indeterminate" />);
    const box = screen.getByRole('checkbox');
    expect(box).toBePartiallyChecked();
    expect(box.querySelectorAll('rect')).toHaveLength(1);

    fireEvent.click(box);
    expect(box).toBeChecked();
    expect(box.querySelectorAll('rect')).toHaveLength(5);
  });

  test('calls onCheckedChange', () => {
    const onChange = jest.fn();
    render(<Checkbox aria-label="Accept" onCheckedChange={onChange} />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  test('uses a real disabled attribute', () => {
    const onChange = jest.fn();
    render(<Checkbox disabled aria-label="Off" onCheckedChange={onChange} />);
    const box = screen.getByRole('checkbox');
    expect(box).toBeDisabled();
    fireEvent.click(box);
    expect(onChange).not.toHaveBeenCalled();
  });

  test('supports indeterminate state via aria-checked', () => {
    render(<Checkbox checked="indeterminate" aria-label="Some" />);
    expect(screen.getByRole('checkbox')).toHaveAttribute(
      'aria-checked',
      'mixed'
    );
  });

  itForwardsRef<HTMLButtonElement>({
    render: (ref) => <Checkbox ref={ref} aria-label="Ref" />,
    tagName: 'BUTTON',
    className: 'mondrian-checkbox-root',
  });

  itPassesThroughAttributes({
    render: (props) => <Checkbox {...props} />,
  });

  itAppliesThemeClasses({
    themes: PLANE_THEMES_WITH_GREEN,
    defaultTheme: 'blue',
    render: (theme) => <Checkbox theme={theme} aria-label="x" />,
    classFor: (theme) => `mondrian-checkbox-${theme}`,
  });
});
