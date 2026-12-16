import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from '../../src/App';
import { usesSummary } from '../../src/components/Skills';
import { projects, roles, usesSkill } from '../../src/content';

const freelance = roles.find((r) => r.id === 'freelance')!;
const pipeline = projects.find((p) => p.id === 'document-pipeline')!;

test('roles match through bullet tags, projects through their skills list', () => {
  expect(usesSkill(freelance, 'React')).toBe(true);
  expect(usesSkill(freelance, 'Docker')).toBe(false);
  expect(usesSkill(pipeline, 'PostgreSQL')).toBe(true);
  expect(usesSkill(pipeline, 'Python')).toBe(false);
});

test('the summary counts matches and says when nothing matches', () => {
  expect(usesSummary(null)).toBe('');
  expect(usesSummary('React')).toBe('React: 1 role and 1 project');
  expect(usesSummary('Python')).toBe('Python: 1 role and 2 projects');
  expect(usesSummary('Claude Code')).toBe('No roles or projects list Claude Code yet');
});

test('picking a skill outlines its role and project; picking it again clears', () => {
  const { container } = render(<App />);
  const skills = within(container.querySelector<HTMLElement>('#skills')!);
  const react = skills.getByRole('button', { name: 'React' });

  fireEvent.click(react);
  expect(react).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('React: 1 role and 1 project')).toBeInTheDocument();
  expect(container.querySelectorAll('[data-uses]')).toHaveLength(2);
  expect(screen.getAllByText('Uses React')).toHaveLength(2);

  fireEvent.click(skills.getByRole('button', { name: 'Docker' }));
  expect(react).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getAllByText('Uses Docker')).toHaveLength(1);

  fireEvent.click(skills.getByRole('button', { name: 'Docker' }));
  expect(container.querySelectorAll('[data-uses]')).toHaveLength(0);
});

test('Credly links name their credential and open in a new tab', () => {
  render(<App />);
  const links = screen.getAllByRole('link', { name: /on Credly/ });
  expect(links).toHaveLength(2);
  expect(links[0]).toHaveAccessibleName(/AWS Certified Solutions Architect/);
  for (const link of links) {
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
  }
});
