import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Hero from '../../src/components/Hero';
import { profile } from '../../src/content';

test('a broken portrait falls back to the monogram', () => {
  render(<Hero />);
  fireEvent.error(screen.getByRole('img', { name: profile.photoAlt }));
  expect(screen.queryByRole('img')).toBeNull();
  expect(screen.getByText('MA')).toBeInTheDocument();
});

test('the three actions point to the resume, projects and contact', () => {
  render(<Hero />);
  const resume = screen.getByRole('link', { name: 'Download resume' });
  expect(resume).toHaveAttribute('href', '/resume/Michelle-Adea-Resume.pdf');
  expect(resume).toHaveAttribute('download');
  expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects');
  expect(screen.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '#contact');
});
