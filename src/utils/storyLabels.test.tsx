import { render, screen } from '@testing-library/react';
import { Checkbox } from '../components/Checkbox';
import { Toggle } from '../components/Toggle';
import { Label } from '../components/Label';
import { Default as checkbox } from '../components/Checkbox/Checkbox.stories';
import { Default as toggle } from '../components/Toggle/Toggle.stories';
import label, { Default } from '../components/Label/Label.stories';

test('standalone checkbox and switch examples have accessible names', () => {
  render(<><Checkbox {...checkbox.args} /><Toggle {...toggle.args} /></>);
  expect(screen.getByRole('checkbox')).toHaveAccessibleName();
  expect(screen.getByRole('switch')).toHaveAccessibleName();
});

test('the standalone Label example does not reference a missing control', () => {
  render(<Label {...label.args} {...Default.args} />);
  expect(screen.getByText('Label Text')).not.toHaveAttribute('for');
});
