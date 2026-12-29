import type { ComponentPropsWithoutRef } from 'react';
import type { PlaneTheme } from '../../themes/Theme.types';

export interface TimelineProps
  extends Omit<ComponentPropsWithoutRef<'ol'>, 'className' | 'style'> {
  /** Decorative leading rule. Defaults to blue. */
  theme?: PlaneTheme;
}

export interface TimelineItemProps
  extends Omit<ComponentPropsWithoutRef<'li'>, 'className' | 'style'> {
  /** Display text, such as “May 2025” or “Present”. */
  date: string;
  /** Valid HTML time value. Omit for free text or ranges. */
  dateTime?: string;
}
