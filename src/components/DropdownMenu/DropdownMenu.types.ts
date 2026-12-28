import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { ComponentTheme } from '../../themes';

export type DropdownMenuTheme = ComponentTheme;

export type DropdownMenuProps = Omit<
  DropdownMenuPrimitive.DropdownMenuProps,
  'className' | 'style'
> & {
  /**
   * Determines the dropdown menu's visual style
   * @default "blue"
   */
  theme?: DropdownMenuTheme;
};

export type DropdownMenuTriggerProps = Omit<
  DropdownMenuPrimitive.DropdownMenuTriggerProps,
  'className' | 'style'
>;

export type DropdownMenuContentProps = Omit<
  DropdownMenuPrimitive.DropdownMenuContentProps,
  'className' | 'style'
> & {
  /**
   * The visual style variant to apply
   * @default inherited from DropdownMenu
   */
  theme?: DropdownMenuTheme;
};

export type DropdownMenuItemProps = Omit<
  DropdownMenuPrimitive.DropdownMenuItemProps,
  'className' | 'style'
>;

export type DropdownMenuCheckboxItemProps = Omit<
  DropdownMenuPrimitive.DropdownMenuCheckboxItemProps,
  'className' | 'style'
>;

export type DropdownMenuRadioGroupProps = Omit<
  DropdownMenuPrimitive.DropdownMenuRadioGroupProps,
  'className' | 'style'
>;

export type DropdownMenuRadioItemProps = Omit<
  DropdownMenuPrimitive.DropdownMenuRadioItemProps,
  'className' | 'style'
>;

export type DropdownMenuLabelProps = Omit<
  DropdownMenuPrimitive.DropdownMenuLabelProps,
  'className' | 'style'
>;

export type DropdownMenuSeparatorProps = Omit<
  DropdownMenuPrimitive.DropdownMenuSeparatorProps,
  'className' | 'style'
>;

export type DropdownMenuGroupProps = Omit<
  DropdownMenuPrimitive.DropdownMenuGroupProps,
  'className' | 'style'
>;

export type DropdownMenuSubProps = Omit<
  DropdownMenuPrimitive.DropdownMenuSubProps,
  'className' | 'style'
>;

export type DropdownMenuSubTriggerProps = Omit<
  DropdownMenuPrimitive.DropdownMenuSubTriggerProps,
  'className' | 'style'
> & {
  /**
   * The visual style variant to apply
   * @default inherited from DropdownMenu
   */
  theme?: DropdownMenuTheme;
};

export type DropdownMenuSubContentProps = Omit<
  DropdownMenuPrimitive.DropdownMenuSubContentProps,
  'className' | 'style'
> & {
  /**
   * The visual style variant to apply
   * @default inherited from DropdownMenu
   */
  theme?: DropdownMenuTheme;
};

export type DropdownMenuItemIndicatorProps = Omit<
  DropdownMenuPrimitive.DropdownMenuItemIndicatorProps,
  'className' | 'style'
>;
