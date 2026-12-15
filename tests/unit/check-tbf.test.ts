// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';

function checkTbf(content: unknown) {
  const dir = mkdtempSync(join(tmpdir(), 'check-tbf-'));
  writeFileSync(join(dir, 'sample.json'), JSON.stringify(content));
  return spawnSync(process.execPath, ['scripts/check-tbf.mjs', dir], { encoding: 'utf8' });
}

test('fails and names the field when a placeholder remains', () => {
  const run = checkTbf([{ id: 'a', bullets: [{ text: 'Built <TBF by MC>.' }] }]);
  expect(run.status).toBe(1);
  expect(run.stderr).toContain('sample.json[0].bullets[0].text');
});

test('passes when only <SOON> remains', () => {
  const run = checkTbf({ caseStudy: { lessons: '<SOON>' } });
  expect(run.status).toBe(0);
});
