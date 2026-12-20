import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowUpRight, Copy, Sparkles, Compass } from 'lucide-react';
import './CommandPalette.css';

const RESUME_URL = 'https://drive.google.com/file/d/1FBgLUM_3lZrcZMSfFUjD4E6Lwi_2G94o/view?usp=sharing';

const CommandPalette = ({ onClose, onSelectProject, onOpenResume, onToggleCompanion, onNotify }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const actions = useMemo(
    () => [
      { label: 'Jump to About Me', tag: 'SECTION', icon: <Compass size={14} />, run: () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Tech Stack', tag: 'SECTION', icon: <Compass size={14} />, run: () => document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to 3D Spinning Projects', tag: 'SECTION', icon: <Compass size={14} />, run: () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to UROP Health AI Research', tag: 'RESEARCH', icon: <Compass size={14} />, run: () => document.querySelector('#research')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Experience & Leadership', tag: 'SECTION', icon: <Compass size={14} />, run: () => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Education', tag: 'SECTION', icon: <Compass size={14} />, run: () => document.querySelector('#education')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Certifications & Recognition', tag: 'SECTION', icon: <Compass size={14} />, run: () => document.querySelector('#certifications')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Community (Rewriting The Code)', tag: 'COMMUNITY', icon: <Compass size={14} />, run: () => document.querySelector('#community')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Contact', tag: 'SECTION', icon: <Compass size={14} />, run: () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Spin to The Last CEO (XGBoost)', tag: 'PROJECT', icon: <Sparkles size={14} />, run: () => onSelectProject?.(0) },
      { label: 'Spin to GeoImpact Risk Engine', tag: 'PROJECT', icon: <Sparkles size={14} />, run: () => onSelectProject?.(1) },
      { label: 'Spin to FridgeMind (Gemini Vision)', tag: 'PROJECT', icon: <Sparkles size={14} />, run: () => onSelectProject?.(2) },
      { label: 'Spin to CardSnap AI (PaddleOCR)', tag: 'PROJECT', icon: <Sparkles size={14} />, run: () => onSelectProject?.(3) },
      { label: 'Spin to SRM Insider AI (RAG)', tag: 'PROJECT', icon: <Sparkles size={14} />, run: () => onSelectProject?.(5) },
      { label: 'Spin to Green-Wash Verifier', tag: 'PROJECT', icon: <Sparkles size={14} />, run: () => onSelectProject?.(6) },
      {
        label: 'Copy SRM Email (kg2878@srmist.edu.in)',
        tag: 'ACTION',
        icon: <Copy size={14} />,
        run: () => {
          navigator.clipboard?.writeText('kg2878@srmist.edu.in');
          onNotify?.('Copied kg2878@srmist.edu.in');
        },
      },
      {
        label: 'Preview Latest Resume PDF',
        tag: 'VAULT',
        icon: <ArrowUpRight size={14} />,
        run: () => {
          if (onOpenResume) onOpenResume();
          else window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
        },
      },
      {
        label: 'Show / Hide Mini-Khanak Companion',
        tag: 'COMPANION',
        icon: <Sparkles size={14} />,
        run: () => onToggleCompanion?.(),
      },
    ],
    [onSelectProject, onOpenResume, onToggleCompanion, onNotify]
  );

  const q = query.trim().toLowerCase();
  const filtered = actions.filter(
    (a) => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)
  );

  return (
    <div className="cmdk-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="cmdk-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-header">
          <Search size={16} className="cmdk-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, resume, companion..."
            className="cmdk-input"
          />
          <button type="button" className="cmdk-esc" onClick={onClose}>
            ESC
          </button>
        </div>
        <div className="cmdk-results">
          {filtered.length ? (
            filtered.map((item) => (
              <button
                key={item.label}
                type="button"
                className="cmdk-item"
                onClick={() => {
                  onClose();
                  item.run();
                }}
              >
                <span className="cmdk-item-left">
                  <span className="cmdk-item-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className="cmdk-item-tag">{item.tag}</span>
              </button>
            ))
          ) : (
            <div className="cmdk-empty">No matching commands found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
