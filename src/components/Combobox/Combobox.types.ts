import type { InputProps } from '../Input/Input.types';

export interface ComboboxOption {
  /** Unique within the list. */
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps
  extends Pick<
    InputProps,
    | 'theme'
    | 'size'
    | 'disabled'
    | 'placeholder'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
    | 'aria-required'
  > {
  id: string;
  options: readonly ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}
