import { useState } from 'react';
import About from './components/About';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Skills from './components/Skills';
import Timeline from './components/Timeline';

const BANDS = [{ id: 'contact', title: 'Resume and contact' }];

export default function App() {
  // The skill picked in the Skills band; Experience and Projects outline what uses it (FR-06).
  const [skill, setSkill] = useState<string | null>(null);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Timeline skill={skill} />
        <ProjectGrid skill={skill} />
        <Skills selected={skill} onSelect={setSkill} />
        {BANDS.map((band) => (
          <section
            key={band.id}
            id={band.id}
            tabIndex={-1}
            className="container band"
            // shortcut: empty bands are full height so scroll-spy has room; drop once Phases 4–8 add content.
            style={{ minHeight: '100svh' }}
          >
            <h2>{band.title}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
