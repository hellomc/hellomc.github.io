import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Timeline, { formatDate } from '../../src/components/Timeline';
import { roles } from '../../src/content';

test('formats month, year-only and present dates', () => {
  expect(formatDate('2024-08')).toBe('Aug 2024');
  expect(formatDate('2015-11')).toBe('Nov 2015');
  expect(formatDate('2019')).toBe('2019');
  expect(formatDate('present')).toBe('Present');
});

test('renders every role in content order', () => {
  render(<Timeline skill={null} />);
  const headings = screen.getAllByRole('heading', { level: 3 });
  expect(headings).toHaveLength(roles.length);
  headings.forEach((heading, i) => expect(heading).toHaveTextContent(roles[i].title));
});

test('only the newest role starts expanded, and a click toggles a role', () => {
  render(<Timeline skill={null} />);
  const buttons = screen.getAllByRole('button');
  expect(buttons.map((b) => b.getAttribute('aria-expanded'))).toEqual(
    roles.map((_, i) => String(i === 0)),
  );
  expect(screen.getByText(roles[0].bullets[0].text)).toBeVisible();
  expect(screen.getByText(roles[1].bullets[0].text)).not.toBeVisible();

  fireEvent.click(buttons[1]);
  expect(buttons[1]).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText(roles[1].bullets[0].text)).toBeVisible();
});
