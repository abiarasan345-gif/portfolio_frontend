import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { profile } from './data/portfolioData';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Certificates from './pages/Certificates';
import NotFound from './pages/NotFound';
import Button from './components/Button';
import CertificateBackground from './components/CertificateBackground';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/certificates', 'Certificates'],
  ['/contact', 'Contact']
];

export default function App() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const f = () => setUp(window.scrollY > 500);
    window.addEventListener('scroll', f);
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <>
      <CertificateBackground />
      <header className="sticky top-0 z-10 border-b border-white/10 bg-ink/85 backdrop-blur">
        <nav className="wrap flex flex-wrap items-center justify-between py-4">
          <Link to="/" className="font-display text-xl font-extrabold">
            {profile.name}
            <span className="text-lime">_</span>
          </Link>
          <button className="chip md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
          <ul
            className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:pt-0`}
          >
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'text-lime underline underline-offset-8' : 'text-white/70 hover:text-white'
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main key={pathname} className="relative z-10 enter min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="relative z-10 wrap mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex gap-3 text-sm">
          <Button ghost href={profile.github}>
            GitHub
          </Button>
          <Button ghost href={profile.linkedin}>
            LinkedIn
          </Button>
          <Button ghost href={profile.resume}>
            Resume
          </Button>
        </div>
      </footer>
      {up && (
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 right-5 size-12 rounded-full bg-lime text-xl text-ink"
        >
          ↑
        </button>
      )}
    </>
  );
}
