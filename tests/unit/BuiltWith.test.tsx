import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import BuiltWith from '../../src/components/BuiltWith';

test('shows the FR-13 text and links to the spec in a new tab', () => {
  render(<BuiltWith />);
  expect(
    screen.getByText(
      "I planned and designed this site myself, then built it with Claude. I decided what goes on every page and how it looks, and I checked each piece as it came together. It's a React app with no trackers or cookies, hosted on GitHub Pages.",
    ),
  ).toBeInTheDocument();
  const link = screen.getByRole('link', { name: /Read the build spec/ });
  expect(link).toHaveAttribute(
    'href',
    'https://github.com/hellomc/hellomc.github.io/blob/main/docs/SPEC.md',
  );
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener');
});
