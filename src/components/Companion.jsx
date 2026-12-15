import { useEffect, useState } from 'react';
import { X, RefreshCw } from 'lucide-react';
import './Companion.css';

const SECTION_FACTS = {
  hero: [
    'Hi! Tap the greeting pill in the hero—I speak English, Hindi, German & Spanish!',
    '9.88 CGPA at SRMIST & recently promoted to AI/ML Lead at SRM Insider.',
  ],
  about: [
    'In school, I led the Environment Club and built a recycled butterfly garden with Swechha NGO.',
    'Youngest speaker at an ICSE panel on sustainability in schools!',
  ],
  skills: [
    'Python & XGBoost daily, plus 180+ LeetCode problems solved in C++ & Python.',
    'From PyTorch TinyML to FastAPI + React—full-stack AI end to end.',
  ],
  projects: [
    'Spin the 3D carousel and drag the sliders inside the front card—every demo is live!',
    "The Last CEO won 'Best Project' & 'Best Team Lead' across 30+ builders.",
  ],
  research: [
    'My UROP Health Companion runs privacy-first on-device AI—0 KB raw biometrics sent to the cloud.',
    'Try sliding the AQI & heart-rate sensors in the Research simulator!',
  ],
  experience: [
    "Promoted from AI/ML Member to Lead at SRM Insider, and joined SRM Placfv's Corporate team in Oct '26!",
    'Also a member of Rewriting The Code (RTC), a global community of women in tech.',
  ],
  education: [
    'Maintaining a 9.88 CGPA in B.Tech CSE at SRMIST Kattankulathur.',
    'Completed the DeepLearning.AI & Stanford Machine Learning Specialization.',
  ],
  contact: [
    'Click Copy Email to grab kg2878@srmist.edu.in in one click—always happy to chat!',
    'Press ⌘K (or Ctrl+K) anytime to jump straight to any section or project.',
  ],
};

const GENERAL_FACTS = [
  'Fun fact: I speak 4 languages — English, Hindi, German & Spanish!',
  'Won Best Project & Best Team Lead for The Last CEO, holding Rank #1 across all phases.',
  'Built a recycled-material butterfly garden with Swechha NGO & installed our city’s first campus e-waste bin.',
  '180+ LeetCode problems solved · 9.88 CGPA · AI/ML Lead @ SRM Insider.',
];

const Companion = ({ mode, onChangeMode }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [factText, setFactText] = useState(SECTION_FACTS.hero[0]);
  const [factCounter, setFactCounter] = useState(0);
  const [bubbleOpen, setBubbleOpen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && SECTION_FACTS[entry.target.id]) {
            const id = entry.target.id;
            setActiveSection(id);
            setFactText(SECTION_FACTS[id][0]);
          }
        });
      },
      { threshold: 0.35 }
    );

    document.querySelectorAll('section[id]').forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  if (mode === 'hidden') {
    return (
      <button
        type="button"
        className="companion-restore-pill"
        onClick={() => onChangeMode('figurine')}
        aria-label="Summon companion guide"
      >
        <span className="restore-dot" />
        <span>Summon Mini-Khanak</span>
      </button>
    );
  }

  const handleNextFact = () => {
    setBubbleOpen(true);
    const pool = [...(SECTION_FACTS[activeSection] || []), ...GENERAL_FACTS];
    const nextIdx = (factCounter + 1) % pool.length;
    setFactCounter(nextIdx);
    setFactText(pool[nextIdx]);
  };

  const toggleStyle = () => {
    onChangeMode(mode === 'figurine' ? 'butterfly' : 'figurine');
    setBubbleOpen(true);
  };

  return (
    <aside className="companion-dock" aria-label="Interactive portfolio companion">
      {bubbleOpen && (
        <div className="companion-bubble">
          <div className="companion-bubble-head">
            <span className="companion-name">
              {mode === 'figurine' ? 'Mini-Khanak' : 'Origami Guide'}
            </span>
            <div className="companion-mini-actions">
              <button
                type="button"
                onClick={toggleStyle}
                title={mode === 'figurine' ? 'Switch to Origami Butterfly' : 'Switch to Mini-Khanak Figurine'}
                aria-label="Switch companion style"
              >
                <RefreshCw size={12} />
                <span>{mode === 'figurine' ? 'Butterfly' : 'Figurine'}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeMode('hidden')}
                title="Hide companion"
                aria-label="Hide companion"
              >
                <X size={13} />
              </button>
            </div>
          </div>
          <p className="companion-fact">{factText}</p>
        </div>
      )}

      <button
        type="button"
        className={`companion-actor ${mode}`}
        onClick={handleNextFact}
        title="Click for another fact about Khanak"
        aria-label="Click for a personal fact about Khanak"
      >
        {mode === 'figurine' ? (
          <img
            src="/companion-figurine.jpg"
            alt="Mini Khanak Figurine"
            className="companion-img"
          />
        ) : (
          <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <g className="bf-left">
              <polygon points="24,24 7,9 11,26 24,28" fill="#10B981" opacity="0.95" />
              <polygon points="24,28 10,30 15,40 24,33" fill="#D97736" opacity="0.9" />
            </g>
            <g className="bf-right">
              <polygon points="24,24 41,9 37,26 24,28" fill="#10B981" opacity="0.82" />
              <polygon points="24,28 38,30 33,40 24,33" fill="#D97736" opacity="0.96" />
            </g>
            <line x1="24" y1="15" x2="24" y2="36" stroke="#F3F2EC" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </aside>
  );
};

export default Companion;
