import { useState, useEffect } from 'react';
import { Menu, X, Command, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

const RESUME_URL = 'https://drive.google.com/file/d/1FBgLUM_3lZrcZMSfFUjD4E6Lwi_2G94o/view?usp=sharing';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Stack', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Research', href: '#research' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Credentials', href: '#certifications' },
  { name: 'Community', href: '#community' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ onOpenPalette, onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25, rootMargin: '-12% 0px -55% 0px' }
    );

    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleResumeClick = (e) => {
    setMobileMenuOpen(false);
    if (onOpenResume && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onOpenResume();
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#hero" className="nav-brand">
          <span className="nav-wordmark">Khanak</span>
        </a>

        <nav className="nav-links desktop-only" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link ${activeSection === sectionId ? 'active' : ''}`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions desktop-only">
          <button
            type="button"
            className="nav-cmd-btn"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Command Palette (Ctrl+K)"
          >
            <Command size={14} />
            <span>K</span>
          </button>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-emerald nav-resume-btn"
            onClick={handleResumeClick}
          >
            Resume <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="mobile-controls mobile-only">
          <button
            type="button"
            className="nav-cmd-btn"
            onClick={onOpenPalette}
            aria-label="Open command palette"
          >
            <Command size={14} />
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={`mobile-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noreferrer"
          className="btn btn-emerald mobile-resume"
          onClick={handleResumeClick}
        >
          View Resume <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
