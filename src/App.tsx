import Header from './components/Header';
import { profile } from './content';

const BANDS = [
  { id: 'about', title: 'About' },
  { id: 'experience', title: 'Experience' },
  { id: 'projects', title: 'Projects' },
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
        <section id="top" tabIndex={-1} className="container band">
          <h1>{profile.name}</h1>
          <p>{profile.headline}</p>
          <p>New site coming soon.</p>
        </section>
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
