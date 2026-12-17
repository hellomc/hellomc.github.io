import { useState } from 'react';
import About from './components/About';
import BuiltWith from './components/BuiltWith';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Skills from './components/Skills';
import Timeline from './components/Timeline';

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
        <BuiltWith />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
