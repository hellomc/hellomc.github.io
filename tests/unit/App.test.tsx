import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from '../../src/App';

test('renders one h1 inside the main landmark', () => {
  render(<App />);
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.getByRole('main')).toContainElement(screen.getByRole('heading', { level: 1 }));
});
