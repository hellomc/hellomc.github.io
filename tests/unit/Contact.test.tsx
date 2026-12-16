import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Contact from '../../src/components/Contact';
import Footer from '../../src/components/Footer';
import { profile } from '../../src/content';

test('contact links come from profile.json and external ones open in a new tab', () => {
  render(<Contact />);
  expect(screen.getByText(/^Open to full-time and contract roles/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute(
    'href',
    `mailto:${profile.email}`,
  );
  for (const [name, href] of [
    ['LinkedIn', profile.linkedin],
    ['GitHub', profile.github],
  ]) {
    const link = screen.getByRole('link', { name });
    expect(link).toHaveAttribute('href', href);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
  }
});

test('the resume card downloads the one PDF', () => {
  render(<Contact />);
  const link = screen.getByRole('link', { name: 'Download PDF' });
  expect(link).toHaveAttribute('href', '/resume/Michelle-Adea-Resume.pdf');
  expect(link).toHaveAttribute('download');
});

test('the footer shows the current year and links back to the top', () => {
  render(<Footer />);
  expect(screen.getByText(`© ${new Date().getFullYear()} ${profile.name}`)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Back to top/ })).toHaveAttribute('href', '#top');
});
