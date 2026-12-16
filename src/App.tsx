import About from './components/About';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Timeline from './components/Timeline';

const BANDS = [
  { id: 'skills', title: 'Skills and credentials' },
  { id: 'contact', title: 'Resume and contact' },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Timeline />
        <ProjectGrid />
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
