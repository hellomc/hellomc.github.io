import { useState } from 'react';
import { roles, usesSkill } from '../content';
import styles from './Timeline.module.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2024-08" → "Aug 2024", "2019" → "2019", "present" → "Present".
export function formatDate(value: string) {
  if (value === 'present') return 'Present';
  const [year, month] = value.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

export default function Timeline({ skill }: { skill: string | null }) {
  const [openIds, setOpenIds] = useState(() => new Set([roles[0].id]));

  function toggle(id: string) {
    setOpenIds((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  return (
    <section id="experience" tabIndex={-1} className="container band">
      <p className="eyebrow">Experience</p>
      <h2>Where I have worked</h2>
      <p className={styles.intro}>Newest first. Select a role to expand it.</p>

      <ol className={styles.rail}>
        {roles.map((role) => {
          const open = openIds.has(role.id);
          const skills = [...new Set(role.bullets.flatMap((bullet) => bullet.skills))];
          const uses = skill !== null && usesSkill(role, skill);
          return (
            <li key={role.id} className={styles.item} data-uses={uses || undefined}>
              {/* Accordion pattern (heading + button with aria-expanded) so the state is announced (FR-04). */}
              <h3 className={styles.heading}>
                <button
                  type="button"
                  className={styles.header}
                  aria-expanded={open}
                  aria-controls={`role-${role.id}`}
                  onClick={() => toggle(role.id)}
                >
                  <span className={styles.title}>{role.title}</span>
                  <span className={styles.meta}>
                    {role.org}
                    {role.place && <span className={styles.place}>{role.place}</span>}
                  </span>
                  <span className={styles.dates}>
                    {role.end === 'present' && <span className={styles.live} aria-hidden="true" />}
                    {formatDate(role.start)} – {formatDate(role.end)}
                  </span>
                  {!open && <span className={`${styles.summary} no-print`}>{role.summary}</span>}
                  <svg
                    className={`${styles.chevron} no-print`}
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 8 5 5 5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </h3>
              {uses && <p className={`uses-tag ${styles.uses}`}>Uses {skill}</p>}
              <div id={`role-${role.id}`} hidden={!open}>
                <ul className={styles.bullets}>
                  {role.bullets.map((bullet) => (
                    <li key={bullet.text}>{bullet.text}</li>
                  ))}
                </ul>
                {skills.length > 0 && (
                  <ul className={styles.chips} aria-label="Skills">
                    {skills.map((skill) => (
                      <li key={skill} className={styles.chip}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
