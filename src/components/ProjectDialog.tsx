import { useEffect, useRef } from 'react';
import { TOPIC_LABELS, type Project } from '../content/types';
import Soon from './Soon';
import styles from './ProjectDialog.module.css';

function Part({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h3 className={`eyebrow ${styles.label}`}>{label}</h3>
      <p className={styles.text}>
        <Soon value={value} />
      </p>
    </div>
  );
}

// Native modal <dialog>: the browser traps focus and closes it on Escape (FR-05).
export default function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const close = () => ref.current?.close();
  const caseStudy = project?.caseStudy;

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
    >
      {project && (
        <>
          <div className={styles.top}>
            <p className="eyebrow">
              {project.featured ? 'Selected work' : TOPIC_LABELS[project.topics[0]]}
            </p>
            <button type="button" className={styles.close} aria-label="Close" onClick={close}>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M5 5l10 10M15 5 5 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <h2 id="project-dialog-title" className={styles.title}>
            {project.title}
          </h2>
          <ul className={styles.tags} aria-label="Topics">
            {project.topics.map((topic) => (
              <li key={topic} className="tag">
                {TOPIC_LABELS[topic]}
              </li>
            ))}
          </ul>

          <div className={styles.result}>
            <h3 className={`eyebrow ${styles.label}`}>Result</h3>
            <p className={styles.resultText}>
              <Soon value={project.result} />
            </p>
            {project.honor && (
              <p className={styles.honor}>
                {project.media?.[0] && (
                  <img
                    src={project.media[0].src}
                    alt={project.media[0].alt}
                    width={40}
                    height={40}
                  />
                )}
                {project.honor}
              </p>
            )}
          </div>

          <div className={styles.parts}>
            <Part label="Problem" value={project.problem} />
            <Part label="Approach" value={project.approach} />
            {caseStudy && (
              <>
                <Part label="Guardrails" value={caseStudy.guardrails} />
                <Part label="Constraints" value={caseStudy.constraints} />
                <Part label="Lessons" value={caseStudy.lessons} />
              </>
            )}
          </div>

          {caseStudy && (
            <div className={styles.diagram}>
              <Soon value={caseStudy.architecture} label="Architecture diagram" />
            </div>
          )}

          {project.note && <p className={styles.note}>{project.note}</p>}

          <ul className={styles.tags} aria-label="Stack">
            {project.stack.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>

          {project.links.length > 0 && (
            <ul className={styles.links}>
              {project.links.map((link) => (
                <li key={link.url}>
                  <a className="text-link" href={link.url} target="_blank" rel="noopener">
                    {link.label} →
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className={styles.footer}>
            <p className={styles.hint}>Esc closes · #project-{project.id}</p>
            <button type="button" className="button button-primary" onClick={close}>
              Back to projects
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
