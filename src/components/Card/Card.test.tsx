import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from '../Dialog';
import {
  PLANE_THEMES_WITH_GREEN,
  itAppliesThemeClasses,
  itForwardsRef,
  itPassesThroughAttributes,
} from '../../test-utils';
import {
  Card,
  CardHeader,
  CardTitle,
  CardPrimaryAction,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card';

describe('Card', () => {
  test.each(['{Enter}', ' '])('opens with %s and restores focus without nesting the link', async (key) => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <Card>
          <CardTitle>
            <DialogTrigger asChild>
              <CardPrimaryAction>Studio archive</CardPrimaryAction>
            </DialogTrigger>
          </CardTitle>
          <CardFooter><a href="#source">Source</a></CardFooter>
        </Card>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Details</DialogTitle>
        </DialogContent>
      </Dialog>
    );
    const trigger = screen.getByRole('button', { name: 'Studio archive' });
    const link = screen.getByRole('link', { name: 'Source' });
    expect(trigger).toHaveAttribute('type', 'button');
    expect(trigger).not.toHaveClass('mondrian-dialog-trigger');
    expect(trigger).not.toContainElement(link);
    await user.tab();
    await user.keyboard(key);
    expect(screen.getByRole('dialog')).toBeVisible();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
    await user.tab();
    expect(link).toHaveFocus();
    await user.click(link);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('renders the card with default props', () => {
    render(
      <Card data-testid="card">
        <CardContent>Test Content</CardContent>
      </Card>
    );

    const card = screen.getByTestId('card');
    expect(card).toBeInTheDocument();
    expect(card).toHaveClass('mondrian-card');
    expect(card).toHaveClass('blue');
  });

  test('applies the correct size class', () => {
    render(
      <Card data-testid="card" size="lg">
        <CardContent>Test Content</CardContent>
      </Card>
    );

    const card = screen.getByTestId('card');
    expect(card).toHaveClass('mondrian-card-lg');
  });

  test('renders all subcomponents correctly', () => {
    render(
      <Card data-testid="card">
        <CardHeader data-testid="header">
          <CardTitle data-testid="title">Card Title</CardTitle>
          <CardDescription data-testid="description">
            Card Description
          </CardDescription>
        </CardHeader>
        <CardContent data-testid="content">Card Content</CardContent>
        <CardFooter data-testid="footer">Card Footer</CardFooter>
      </Card>
    );

    expect(screen.getByTestId('header')).toHaveClass('mondrian-card-header');
    expect(screen.getByTestId('title')).toHaveClass('mondrian-card-title');
    expect(screen.getByTestId('description')).toHaveClass(
      'mondrian-card-description'
    );
    expect(screen.getByTestId('content')).toHaveClass('mondrian-card-content');
    expect(screen.getByTestId('footer')).toHaveClass('mondrian-card-footer');
  });

  test('does not expose className and keeps decoration out of the DOM', () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Title</CardTitle>
        </CardHeader>
      </Card>
    );
    const card = screen.getByTestId('card');
    // The frame adds no decorative children.
    expect(card.children).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument();
  });
  itForwardsRef<HTMLDivElement>({
    render: (ref) => (
      <Card ref={ref}>
        <CardContent>Test Content</CardContent>
      </Card>
    ),
    tagName: 'DIV',
    className: 'mondrian-card',
  });

  itPassesThroughAttributes({
    render: (props) => (
      <Card {...props}>
        <CardContent>Test Content</CardContent>
      </Card>
    ),
  });

  itAppliesThemeClasses({
    themes: PLANE_THEMES_WITH_GREEN,
    defaultTheme: 'blue',
    render: (theme) => (
      <Card theme={theme}>
        <CardContent>Test Content</CardContent>
      </Card>
    ),
    classFor: (theme) => theme,
  });
});
