import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

// §11: the published resume carries no tool or date metadata. Re-strip it if the PDF is replaced.
test('resume PDF has no creator, producer or date metadata', () => {
  const pdf = readFileSync('public/resume/Michelle-Adea-Resume.pdf', 'latin1');
  for (const key of ['/Creator', '/Producer', '/CreationDate', '/ModDate', '/Author', '/Metadata'])
    expect(pdf, key).not.toContain(key);
});
