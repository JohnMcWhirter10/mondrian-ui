import { render, screen } from '@testing-library/react';
import {
  PLANE_THEMES,
  itAppliesThemeClasses,
  itForwardsRef,
  itPassesThroughAttributes,
} from '../../test-utils';
import { Heading, Text } from './index';

describe('Heading', () => {
  test('defaults to level 2', () => {
    render(<Heading>Title</Heading>);
    const el = screen.getByRole('heading', { level: 2 });
    expect(el).toHaveClass('mondrian-heading');
    expect(el).toHaveClass('mondrian-heading-2');
  });

  test.each([1, 2, 3, 4, 5, 6] as const)('level %i renders h%i', (level) => {
    render(<Heading level={level}>Title</Heading>);
    const el = screen.getByRole('heading', { level });
    expect(el.tagName).toBe(`H${level}`);
    expect(el).toHaveClass(`mondrian-heading-${level}`);
  });

  test('editorial size and a decorative index leave the heading name and level intact', () => {
    render(<Heading level={2} size="display" index="01" rule={false}>Work</Heading>);
    const heading = screen.getByRole('heading', { level: 2, name: 'Work' });
    expect(heading).toHaveClass('mondrian-heading-display');
    expect(heading).toHaveClass('mondrian-heading-no-rule');
    expect(screen.getByText('01')).toHaveAttribute('aria-hidden', 'true');
    expect(heading).not.toHaveAttribute('index');
  });

  test('section size supports a zero index and a custom tag', () => {
    render(<Heading as="h3" size="section" index={0}>Studio</Heading>);
    const heading = screen.getByRole('heading', { level: 3, name: 'Studio' });
    expect(heading).toHaveClass('mondrian-heading-section');
    expect(screen.getByText('0')).toHaveAttribute('aria-hidden', 'true');
  });

  test('as separates the element from the visual level', () => {
    render(
      <Heading level={1} as="h3">
        Title
      </Heading>
    );
    const el = screen.getByRole('heading', { level: 3 });
    expect(el).toHaveClass('mondrian-heading-1');
  });

  itForwardsRef<HTMLHeadingElement>({
    render: (ref) => <Heading ref={ref}>Title</Heading>,
    tagName: 'H2',
    className: 'mondrian-heading',
  });

  itAppliesThemeClasses({
    themes: PLANE_THEMES,
    defaultTheme: 'neutral',
    render: (theme) => <Heading theme={theme}>Title</Heading>,
    classFor: (theme) => `mondrian-heading-${theme}`,
  });

  test('accent bar adds no content to the accessibility tree', () => {
    render(<Heading theme="red">Title</Heading>);
    expect(screen.getByRole('heading')).toHaveTextContent(/^Title$/);
    expect(screen.getByRole('heading').children).toHaveLength(0);
  });
});

describe('Text', () => {
  test('renders a p at small size by default', () => {
    render(<Text>Body</Text>);
    const el = screen.getByText('Body');
    expect(el.tagName).toBe('P');
    expect(el).toHaveClass('mondrian-text');
    expect(el).toHaveClass('mondrian-text-small');
  });

  test.each(['eyebrow', 'muted'] as const)('keeps %s independent of text size', variant => {
    render(<Text as="span" size="medium" variant={variant}>Details</Text>);
    const text = screen.getByText('Details');
    expect(text).toHaveClass(`mondrian-text-${variant}`);
    expect(text).toHaveClass('mondrian-text-medium');
    expect(text).not.toHaveAttribute('variant');
  });

  test('applies as and size', () => {
    render(
      <Text as="span" size="large">
        Body
      </Text>
    );
    const el = screen.getByText('Body');
    expect(el.tagName).toBe('SPAN');
    expect(el).toHaveClass('mondrian-text-large');
  });

  itForwardsRef<HTMLElement>({
    render: (ref) => <Text ref={ref}>Body</Text>,
    tagName: 'P',
    className: 'mondrian-text',
  });

  itPassesThroughAttributes({
    render: (props) => <Text {...props}>Body</Text>,
  });
});
