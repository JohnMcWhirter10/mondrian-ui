import * as React from 'react';
import { SkeletonProps } from './Skeleton.types';
import './Skeleton.css';

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    { width = '100%', height = 16, theme = 'neutral', ...props },
    ref
  ) => {
    return (
      <div
        {...props}
        ref={ref}
        aria-hidden="true"
        className={`mondrian-skeleton mondrian-skeleton-${theme}`}
        style={{ width, height }}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

export { Skeleton };
