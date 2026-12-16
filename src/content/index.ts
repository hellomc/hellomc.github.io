import type {
  Credential,
  CredentialKind,
  Profile,
  Project,
  Role,
  SkillGroup,
  Topic,
} from './types';
import profileJson from './profile.json';
import experienceJson from './experience.json';
import projectsJson from './projects.json';
import skillsJson from './skills.json';
import credentialsJson from './credentials.json';

// Typed assignments make a bad content shape fail `tsc`.
// JSON widens string unions to string, so those two fields are narrowed here
// and their values are checked in tests/unit/content.test.ts.
export const profile: Profile = profileJson;
export const roles: Role[] = experienceJson;
export const skillGroups: SkillGroup[] = skillsJson;
export const projects: Project[] = projectsJson.map((p) => ({ ...p, topics: p.topics as Topic[] }));
export const credentials: Credential[] = credentialsJson.map((c) => ({
  ...c,
  kind: c.kind as CredentialKind,
}));

// A role uses a skill when one of its bullets is tagged with it; a project, when it lists it (FR-06).
export const usesSkill = (item: Role | Project, skill: string) =>
  'bullets' in item
    ? item.bullets.some((b) => b.skills.includes(skill))
    : item.skills.includes(skill);

// Monogram for the header and the portrait fallback ("MA").
export const initials = profile.name
  .split(' ')
  .map((word) => word[0])
  .join('');
