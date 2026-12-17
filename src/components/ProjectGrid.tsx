import { useEffect, useState } from 'react';
import { profile, projects, usesSkill } from '../content';
import { TOPIC_LABELS, TOPICS, type Project, type Topic } from '../content/types';
import ProjectDialog from './ProjectDialog';
import Soon from './Soon';
import styles from './ProjectGrid.module.css';

// No topic selected means "All"; several selected topics combine as "any of" (FR-05).
export function filterProjects(list: Project[], selected: ReadonlySet<Topic>) {
  return selected.size === 0 ? list : list.filter((p) => p.topics.some((t) => selected.has(t)));
}

const HASH_PREFIX = '#project-';
const idFromHash = () =>
  location.hash.startsWith(HASH_PREFIX) ? location.hash.slice(HASH_PREFIX.length) : null;

export default function ProjectGrid({ skill }: { skill: string | null }) {
  const [selected, setSelected] = useState<Set<Topic>>(() => new Set());
  const [openId, setOpenId] = useState<string | null>(null);
  const visible = filterProjects(projects, selected);

  // The URL hash says which project is open, so links and the back button work (FR-05).
  useEffect(() => {
    const sync = () => setOpenId(idFromHash());
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function toggle(topic: Topic) {
    setSelected((current) => {
      const next = new Set(current);
      if (!next.delete(topic)) next.add(topic);
      return next;
    });
  }

  // Runs after the dialog has closed, so focus can move back to the page.
  function handleClose() {
    if (idFromHash()) history.replaceState(null, '', location.pathname + location.search);
    if (openId) document.getElementById(`open-${openId}`)?.focus();
    setOpenId(null);
  }

  return (
    <section id="projects" tabIndex={-1} className="container band">
      <p className="eyebrow">Projects</p>
      <h2>Things I have built</h2>
      <p className={styles.intro}>
        Filter by topic. Open a card for the problem, approach and result.
      </p>

      <div className={`${styles.toolbar} no-print`}>
        <div className={styles.filters} role="group" aria-label="Filter by topic">
          <button
            type="button"
            className={styles.filter}
            aria-pressed={selected.size === 0}
            onClick={() => setSelected(new Set())}
          >
            All
          </button>
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className={styles.filter}
              aria-pressed={selected.has(topic)}
              onClick={() => toggle(topic)}
            >
              {TOPIC_LABELS[topic]}
            </button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>
      </div>

      <ul className={styles.grid}>
        {visible.map((project) => (
          <li
            key={project.id}
            className={`${styles.card} ${project.featured ? styles.featured : ''}`}
            data-uses={(skill !== null && usesSkill(project, skill)) || undefined}
          >
            <div className={styles.body}>
              <div className={styles.eyebrowRow}>
                <p className="eyebrow">
                  {project.featured ? 'Selected work' : TOPIC_LABELS[project.topics[0]]}
                </p>
                {project.media?.[0] && (
                  <img
                    className={styles.badge}
                    src={project.media[0].src}
                    alt={project.media[0].alt}
                    width={56}
                    height={56}
                    loading="lazy"
                  />
                )}
              </div>
              {skill !== null && usesSkill(project, skill) && (
                <p className="uses-tag">Uses {skill}</p>
              )}
              <h3 className={styles.title}>
                <button
                  id={`open-${project.id}`}
                  type="button"
                  className={styles.open}
                  onClick={() => (location.hash = HASH_PREFIX + project.id)}
                >
                  {project.title}
                </button>
              </h3>
              <p className={styles.tagline}>{project.tagline}</p>
              {project.featured ? (
                <>
                  <ul className={styles.tags}>
                    {project.stack.slice(0, 3).map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className={`text-link ${styles.cta} no-print`} aria-hidden="true">
                    Read the case study →
                  </span>
                </>
              ) : (
                <p className={styles.stack}>{project.stack.join(' · ')}</p>
              )}
            </div>
            {project.caseStudy && (
              <div className={`${styles.diagram} no-print`}>
                <Soon value={project.caseStudy.architecture} label="Architecture diagram" />
              </div>
            )}
          </li>
        ))}
        {profile.github && (
          <li className={`${styles.card} ${styles.github} no-print`}>
            <h3 className={styles.title}>More on GitHub</h3>
            <p className={styles.stack}>{profile.github.replace(/^https:\/\//, '')}</p>
            <a className="text-link" href={profile.github} target="_blank" rel="noopener">
              View profile →
            </a>
          </li>
        )}
      </ul>

      <ProjectDialog
        project={projects.find((p) => p.id === openId) ?? null}
        onClose={handleClose}
      />
    </section>
  );
}
