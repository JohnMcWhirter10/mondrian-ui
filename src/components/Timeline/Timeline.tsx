import { forwardRef } from 'react';
import type { TimelineProps, TimelineItemProps } from './Timeline.types';
import './Timeline.css';

/**
 * Use for dated sequences, not independent cards. Items stay in source order.
 * <Timeline><TimelineItem date="May 2025" dateTime="2025-05">Opened studio</TimelineItem></Timeline>
 * Supply the heading level and any body content as children.
 */
export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(
  ({ theme = 'blue', ...props }, ref) => (
    <ol role="list" {...props} ref={ref} className={`mondrian-timeline mondrian-timeline-${theme}`} />
  )
);
Timeline.displayName = 'Timeline';

export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(
  ({ date, dateTime, children, ...props }, ref) => (
    <li {...props} ref={ref} className="mondrian-timeline-item">
      <div className="mondrian-timeline-date">
        {dateTime ? <time dateTime={dateTime}>{date}</time> : date}
      </div>
      <div className="mondrian-timeline-body">{children}</div>
    </li>
  )
);
TimelineItem.displayName = 'TimelineItem';
