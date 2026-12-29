import * as React from 'react';
import type { ActionRowProps } from './ActionRow.types';
import './ActionRow.css';

/**
 * Space independent actions: <ActionRow><Button>Save</Button><Button>Cancel</Button></ActionRow>.
 * Direct children stack at 370px or less. Use ButtonGroup for joined toggles instead.
 */
export const ActionRow = React.forwardRef<HTMLDivElement, ActionRowProps>(
  (props, ref) => <div {...props} ref={ref} className="mondrian-action-row" />
);

ActionRow.displayName = 'ActionRow';
