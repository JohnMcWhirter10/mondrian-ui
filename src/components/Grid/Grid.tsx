import * as React from 'react';
import { GridItemProps, GridProps } from './Grid.types';
import './Grid.css';

const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  (
    {
      children,
      columns = 12,
      gap = 'none',
      lines = false,
      theme = 'neutral',
      ...props
    },
    ref
  ) => {
    const gridClassName = [
      'mondrian-grid',
      `mondrian-grid-gap-${lines ? 'none' : gap}`,
      `mondrian-grid-${theme}`,
      lines ? 'mondrian-grid-lines' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const isResponsive = typeof columns === 'object';
    const responsive = isResponsive ? columns : undefined;
    const gridStyle = isResponsive ? undefined : {
      gridTemplateColumns: typeof columns === 'number'
        ? `repeat(${columns}, minmax(0, 1fr))`
        : columns,
    };

    return (
      <div
        {...props}
        ref={ref}
        className={gridClassName}
        style={gridStyle}
        data-cols-base={responsive?.base}
        data-cols-md={responsive?.md}
        data-cols-lg={responsive?.lg}
      >
        {children}
      </div>
    );
  }
);

Grid.displayName = 'Grid';

const GridItem = React.forwardRef<HTMLDivElement, GridItemProps>(
  ({ children, span, rowSpan, ...props }, ref) => {
    const itemStyle: React.CSSProperties = {
      ...(span ? { gridColumn: `span ${span} / span ${span}` } : {}),
      ...(rowSpan ? { gridRow: `span ${rowSpan} / span ${rowSpan}` } : {}),
    };

    return (
      <div
        {...props}
        ref={ref}
        className="mondrian-grid-item"
        style={itemStyle}
      >
        {children}
      </div>
    );
  }
);

GridItem.displayName = 'GridItem';

export { Grid, GridItem };
