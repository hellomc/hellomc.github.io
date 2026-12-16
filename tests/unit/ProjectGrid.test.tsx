import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import ProjectGrid, { filterProjects } from '../../src/components/ProjectGrid';
import { projects } from '../../src/content';
import type { Topic } from '../../src/content/types';

const ids = (selected: Topic[]) => filterProjects(projects, new Set(selected)).map((p) => p.id);

test('no topic selected shows every project', () => {
  expect(ids([])).toEqual(projects.map((p) => p.id));
});

test('one topic shows only its projects', () => {
  expect(ids(['security'])).toEqual(['document-pipeline', 'defcon']);
});

test('several topics combine as "any of"', () => {
  expect(ids(['security', 'data'])).toEqual(['document-pipeline', 'defcon', 'chicago-transit']);
});

test('chips filter the grid, update the count and "All" resets', () => {
  render(<ProjectGrid skill={null} />);
  const all = screen.getByRole('button', { name: 'All' });
  expect(all).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('5 projects')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Security' }));
  expect(all).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByText('2 projects')).toBeInTheDocument();

  fireEvent.click(all);
  expect(screen.getByText('5 projects')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Security' })).toHaveAttribute('aria-pressed', 'false');
});
