import * as React from 'react';
import { ComponentTheme } from '../../themes';

export type CardTheme = ComponentTheme;

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /**
   * The theme color for the card
   * @default "blue"
   */
  theme?: CardTheme;

  /**
   * The size of the card
   * @default "default"
   */
  size?: 'default' | 'sm' | 'lg';
}

export interface CardHeaderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {}

export interface CardFooterProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {}

export interface CardTitleProps
  extends Omit<React.HTMLAttributes<HTMLHeadingElement>, 'className' | 'style'> {}

export type CardPrimaryActionProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'className' | 'style' | 'type'
>;

export interface CardDescriptionProps
  extends Omit<React.HTMLAttributes<HTMLParagraphElement>, 'className' | 'style'> {}

export interface CardContentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {}
