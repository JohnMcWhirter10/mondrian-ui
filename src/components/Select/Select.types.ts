import * as SelectPrimitive from '@radix-ui/react-select';
import { ComponentTheme } from '../../themes';

export type SelectTheme = ComponentTheme;

export type SelectProps = Omit<SelectPrimitive.SelectProps, 'className' | 'style'> & {
  /**
   * The plane color of the swatch on the trigger and of the highlighted item.
   * Pass it to SelectTrigger and SelectContent (the Radix root renders no
   * element, so it cannot carry the theme to them).
   * @default "blue"
   */
  theme?: SelectTheme;

  /**
   * Determines the select's size
   * @default "default"
   */
  size?: 'default' | 'sm' | 'lg';
};

export type SelectTriggerProps = Omit<
  SelectPrimitive.SelectTriggerProps,
  'className' | 'style'
>;

export type SelectContentProps = Omit<
  SelectPrimitive.SelectContentProps,
  'className' | 'style'
>;

export type SelectItemProps = Omit<
  SelectPrimitive.SelectItemProps,
  'className' | 'style'
>;

export type SelectLabelProps = Omit<
  SelectPrimitive.SelectLabelProps,
  'className' | 'style'
>;

export type SelectSeparatorProps = Omit<
  SelectPrimitive.SelectSeparatorProps,
  'className' | 'style'
>;

export type SelectGroupProps = Omit<
  SelectPrimitive.SelectGroupProps,
  'className' | 'style'
>;

export type SelectValueProps = Omit<
  SelectPrimitive.SelectValueProps,
  'className' | 'style'
>;
