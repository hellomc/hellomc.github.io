// Content schema from spec §4, plus the additions approved in Phase 2.

export const TOPICS = ['agents', 'mlops-cloud', 'security', 'nlp-ml', 'data'] as const;
export type Topic = (typeof TOPICS)[number];
export const TOPIC_LABELS: Record<Topic, string> = {
  agents: 'Agents',
  'mlops-cloud': 'MLOps and cloud',
  security: 'Security',
  'nlp-ml': 'NLP and ML',
  data: 'Data',
};

export const CREDENTIAL_KINDS = ['education', 'certification'] as const;
export type CredentialKind = (typeof CREDENTIAL_KINDS)[number];

export interface Image {
  src: string;
  alt: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  headline: string;
  subtitle: string;
  tagline: string;
  email: string;
  linkedin: string;
  github?: string;
  photo?: string;
  photoAlt?: string;
  bioShort: string;
  bioLong: string;
  beyondResume: string[];
  openTo: string;
  stats: Stat[];
}

export interface Role {
  id: string;
  title: string;
  org: string;
  place?: string;
  start: string; // "YYYY-MM" or "YYYY"
  end: string; // "YYYY-MM", "YYYY" or "present"
  summary: string; // one line shown while the role is collapsed
  bullets: { text: string; skills: string[] }[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  topics: Topic[];
  stack: string[];
  skills: string[]; // names from skills.json, for cross-highlighting (FR-06)
  problem: string;
  approach: string;
  result: string;
  links: { label: string; url: string }[];
  media?: Image[];
  featured: boolean;
  honor?: string;
  note?: string;
  caseStudy?: { constraints: string; architecture: string; guardrails: string; lessons: string };
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export interface Credential {
  id: string;
  kind: CredentialKind;
  name: string;
  issuer: string;
  date: string;
  url?: string;
  verifier?: string; // defaults to Credly in Skills.tsx
  images?: Image[];
}
