import { credentials, projects, roles, skillGroups, usesSkill } from '../content';
import styles from './Skills.module.css';

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Announced after each pick, so screen reader users hear what got outlined (FR-06).
export function usesSummary(skill: string | null) {
  if (!skill) return '';
  const r = roles.filter((role) => usesSkill(role, skill)).length;
  const p = projects.filter((project) => usesSkill(project, skill)).length;
  if (r + p === 0) return `No roles or projects list ${skill} yet`;
  return `${skill}: ${count(r, 'role')} and ${count(p, 'project')}`;
}

export default function Skills({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (skill: string | null) => void;
}) {
  return (
    <section id="skills" tabIndex={-1} className={`container band ${styles.band}`}>
      <div>
        <p className={`eyebrow ${styles.eyebrow}`}>
          Skills <span className={`soon ${styles.soon}`}>To be updated soon</span>
        </p>
        <h2>What I work with</h2>
        <p className={styles.intro}>
          Select a skill to outline the roles and projects that use it.
        </p>

        {skillGroups.map((group) => (
          <div key={group.id} className={styles.group}>
            <h3 id={`skills-${group.id}`} className={styles.label}>
              {group.label}
            </h3>
            <ul className={styles.chips} aria-labelledby={`skills-${group.id}`}>
              {group.skills.map((skill) => (
                <li key={skill}>
                  <button
                    type="button"
                    className={styles.chip}
                    aria-pressed={selected === skill}
                    onClick={() => onSelect(selected === skill ? null : skill)}
                  >
                    {skill}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className={`${styles.status} no-print`} aria-live="polite">
          {usesSummary(selected)}
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Education and credentials</h3>
        <ul className={styles.credentials}>
          {credentials.map((c) => (
            <li key={c.id}>
              <p className={styles.name}>{c.name}</p>
              <p className={styles.issuer}>{c.issuer}</p>
              <p className={styles.date}>{c.date}</p>
              {c.url && (
                <a className="text-link" href={c.url} target="_blank" rel="noopener">
                  Verify<span className="visually-hidden"> {c.name}</span> on{' '}
                  {c.verifier ?? 'Credly'}
                  <span aria-hidden="true"> ↗</span>
                </a>
              )}
              {c.images && (
                <div className={styles.badges}>
                  {c.images.map((image) => (
                    <img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      width={72}
                      height={72}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
