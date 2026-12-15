import { useCallback, useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader';
import SpatialBackdrop from './components/SpatialBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Research from './components/Research';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Companion from './components/Companion';
import CommandPalette from './components/CommandPalette';
import './App.css';

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [companionMode, setCompanionMode] = useState('figurine');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const projectsRef = useRef(null);

  const notify = useCallback((message) => {
    setToastMsg(message);
    setToastVisible(true);
  }, []);

  useEffect(() => {
    if (!toastVisible) return undefined;
    const t = setTimeout(() => setToastVisible(false), 2400);
    return () => clearTimeout(t);
  }, [toastVisible, toastMsg]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll progress rail
  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const cycleCompanion = useCallback(() => {
    setCompanionMode((prev) => {
      const next = prev === 'figurine' ? 'butterfly' : prev === 'butterfly' ? 'hidden' : 'figurine';
      notify(
        next === 'figurine'
          ? 'Companion: Mini-Khanak Figurine'
          : next === 'butterfly'
          ? 'Companion: Origami Butterfly'
          : 'Companion hidden'
      );
      return next;
    });
  }, [notify]);

  return (
    <div className="app-container">
      <Preloader />
      <SpatialBackdrop />

      <div
        className="scroll-progress-bar"
        style={{ width: `${(scrollProgress * 100).toFixed(2)}%` }}
        aria-hidden="true"
      />

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main className="app-main">
        <Hero onNotify={notify} />
        <About />
        <Skills />
        <Projects ref={projectsRef} />
        <Research />
        <Experience />
        <Education />
        <Contact onNotify={notify} />
      </main>

      <Footer onOpenPalette={() => setPaletteOpen(true)} />

      <Companion mode={companionMode} onChangeMode={setCompanionMode} />

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onSelectProject={(idx) => projectsRef.current?.focusProject(idx)}
          onCycleCompanion={cycleCompanion}
          onNotify={notify}
        />
      )}

      <div className={`site-toast ${toastVisible ? 'show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </div>
  );
}

export default App;
