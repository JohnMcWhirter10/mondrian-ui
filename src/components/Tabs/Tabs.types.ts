import * as TabsPrimitive from '@radix-ui/react-tabs';
import { ComponentTheme } from '../../themes';

export type TabsTheme = ComponentTheme;

export type TabsProps = Omit<TabsPrimitive.TabsProps, 'className' | 'style'> & {
  /**
   * Colour of the active tab
   * @default "blue"
   */
  theme?: TabsTheme;
};

export type TabsListProps = Omit<TabsPrimitive.TabsListProps, 'className' | 'style'>;
export type TabsTriggerProps = Omit<
  TabsPrimitive.TabsTriggerProps,
  'className' | 'style'
>;
export type TabsContentProps = Omit<
  TabsPrimitive.TabsContentProps,
  'className' | 'style'
>;
