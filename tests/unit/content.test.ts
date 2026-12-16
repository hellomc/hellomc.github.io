// @vitest-environment node
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { credentials, profile, projects, roles, skillGroups } from '../../src/content';
import { CREDENTIAL_KINDS, TOPICS } from '../../src/content/types';

const TBF = '<TBF by MC>';
const DATE = /^\d{4}(-(0[1-9]|1[0-2]))?$/;
const ids = (items: { id: string }[]) => items.map((i) => i.id);
const unique = (values: string[]) => new Set(values).size === values.length;

describe('content schema', () => {
  test('ids are unique within each file', () => {
    for (const list of [roles, projects, skillGroups, credentials]) {
      expect(unique(ids(list)), ids(list).join(', ')).toBe(true);
    }
  });

  test('role dates are YYYY-MM, YYYY or present', () => {
    for (const { id, start, end } of roles) {
      expect(start === TBF || DATE.test(start), `${id}.start ${start}`).toBe(true);
      expect(end === TBF || end === 'present' || DATE.test(end), `${id}.end ${end}`).toBe(true);
    }
  });

  test('every role has 2 to 4 bullets (FR-04)', () => {
    for (const r of roles) {
      expect(r.bullets.length, r.id).toBeGreaterThanOrEqual(2);
      expect(r.bullets.length, r.id).toBeLessThanOrEqual(4);
    }
  });

  test('every bullet skill exists in skills.json', () => {
    const known = new Set(skillGroups.flatMap((g) => g.skills));
    const unknown = roles.flatMap((r) =>
      r.bullets.flatMap((b) => b.skills.filter((s) => !known.has(s)).map((s) => `${r.id}: ${s}`)),
    );
    expect(unknown).toEqual([]);
  });

  test('every project skill exists in skills.json', () => {
    const known = new Set(skillGroups.flatMap((g) => g.skills));
    const unknown = projects.flatMap((p) =>
      p.skills.filter((s) => !known.has(s)).map((s) => `${p.id}: ${s}`),
    );
    expect(unknown).toEqual([]);
  });

  test('project topics and credential kinds are valid', () => {
    for (const p of projects) {
      expect(p.topics.length, p.id).toBeGreaterThan(0);
      for (const t of p.topics) expect(TOPICS, p.id).toContain(t);
    }
    for (const c of credentials) expect(CREDENTIAL_KINDS, c.id).toContain(c.kind);
  });

  test('exactly one project is featured', () => {
    expect(projects.filter((p) => p.featured)).toHaveLength(1);
  });

  test('every local image exists in public/', () => {
    const images = [
      profile.photo,
      ...projects.flatMap((p) => p.media?.map((m) => m.src) ?? []),
      ...credentials.flatMap((c) => c.images?.map((i) => i.src) ?? []),
    ].filter((src): src is string => !!src);
    expect(images.filter((src) => !existsSync(join('public', src)))).toEqual([]);
  });
});
