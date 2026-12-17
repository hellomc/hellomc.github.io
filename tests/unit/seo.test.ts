import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { profile } from '../../src/content';

// index.html is static; these checks keep its head and noscript in step with profile.json.
const html = readFileSync('index.html', 'utf8');
const doc = new DOMParser().parseFromString(html, 'text/html');
const meta = (key: string) =>
  doc.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.getAttribute('content');
const description = `${profile.headline}. ${profile.subtitle}. ${profile.tagline}`;
const title = `${profile.name} · ${profile.headline}`;

test('title and descriptions come from profile.json', () => {
  expect(doc.title).toBe(title);
  for (const key of ['og:title', 'twitter:title']) expect(meta(key), key).toBe(title);
  for (const key of ['description', 'og:description', 'twitter:description'])
    expect(meta(key), key).toBe(description);
});

test('canonical and image URLs are absolute on the live site', () => {
  expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
    'https://hellomc.github.io/',
  );
  expect(meta('og:url')).toBe('https://hellomc.github.io/');
  for (const key of ['og:image', 'twitter:image'])
    expect(meta(key), key).toBe('https://hellomc.github.io/og-image.png');
  expect(meta('twitter:card')).toBe('summary_large_image');
});

test('JSON-LD Person parses and matches profile.json', () => {
  const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
  expect(ld).toMatchObject({
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.headline,
    description,
    url: 'https://hellomc.github.io/',
    sameAs: [profile.linkedin, profile.github],
  });
});

test('noscript has the name, headline, email, LinkedIn and resume', () => {
  // DOMParser keeps <noscript> as raw text, so check the markup.
  const noscript = html.slice(html.indexOf('<noscript>'), html.indexOf('</noscript>'));
  for (const text of [
    profile.name,
    profile.headline,
    `mailto:${profile.email}`,
    profile.linkedin,
    '/resume/Michelle-Adea-Resume.pdf',
  ])
    expect(noscript).toContain(text);
});
