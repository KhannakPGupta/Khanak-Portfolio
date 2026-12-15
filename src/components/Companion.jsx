import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import './Companion.css';

const SECTION_FACTS = {
  hero: [
    'Hi! I speak 4 languages — try clicking EN, HI, DE, or ES above!',
    'Tap me anytime for fun facts about Khanak!',
  ],
  about: [
    'Elected Environment Club Head for 2 years & built a recycled butterfly garden with Swechha NGO.',
    'Youngest speaker at an ICSE panel on sustainability in schools!',
  ],
  skills: [
    'Python & XGBoost daily, backed by 180+ LeetCode problems solved and a 9.88 CGPA.',
    'Bridging research & engineering — from PyTorch TinyML to FastAPI and React.',
  ],
  projects: [
    'Drag the 3D ring and slide the live demos inside the front card!',
    "The Last CEO won 'Best Project' & 'Best Team Lead' across 30+ builders.",
  ],
  research: [
    'My UROP Health Companion runs on-device Federated AI — 0 KB raw biometrics sent to cloud.',
    'Try the AQI & heart-rate sliders to test the early-warning strain score!',
  ],
  experience: [
    "Promoted to AI/ML Lead at SRM Insider in 4 months & joined SRM Placfv's Corporate team!",
    'Selected member of Rewriting The Code (RTC), a global women-in-tech community.',
  ],
  education: [
    'Maintaining a 9.88 CGPA in B.Tech CSE at SRMIST Kattankulathur.',
    'Completed the DeepLearning.AI & Stanford ML Specialization.',
  ],
  contact: [
    'One-click copy kg2878@srmist.edu.in — always happy to connect!',
    'Press ⌘K (or Ctrl+K) anywhere to jump straight to any section.',
  ],
};

const FUN_FACTS = [
  'I speak 4 languages: English & Hindi (fluent), plus German & Spanish!',
  'Partnered with Saahas NGO to install my city’s first campus e-waste bin.',
  'Built a recycled-material butterfly garden with Swechha Organization.',
  'FridgeMind turns a messy fridge photo into zero-waste recipes in ~3 seconds!',
  'GeoImpact hits R² = 0.97 (RMSE 0.088) across 2,160 APAC shock scenarios.',
  'CardSnap AI parses business cards in ~5s with OpenCV + PaddleOCR + fuzzy dedupe.',
  'Built Yukti-AI on AWS PartyRock for rural women micro-entrepreneurs.',
  'Glass-box AI fan — SHAP explainability powers both The Last CEO and GeoImpact.',
  'Movie Recommender searches 45k+ films via TF-IDF cosine similarity + TMDB API.',
  'Green-Wash Verifier uses NetworkX graphs to audit supply-chain emissions.',
  '180+ LeetCode problems solved while leading ML workshops at SRM Insider.',
  'At SRM Placfv’s (Corporate), I help coordinate industry recruiters & placement drives.',
];

const Companion = ({ visible, onToggleVisible }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [factText, setFactText] = useState(SECTION_FACTS.hero[0]);
  const [factIndex, setFactIndex] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const hideTimerRef = useRef(null);
  const hoveredRef = useRef(false);

  const scheduleBubbleHide = useCallback(() => {
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      if (!hoveredRef.current) {
        setBubbleVisible(false);
      }
    }, 5800);
  }, []);

  const flashBubble = useCallback(
    (text) => {
      if (text) setFactText(text);
      setBubbleVisible(true);
      scheduleBubbleHide();
    },
    [scheduleBubbleHide]
  );

  // Initial gentle auto-hide after greeting is read
  useEffect(() => {
    if (!visible) return undefined;
    scheduleBubbleHide();
    return () => clearTimeout(hideTimerRef.current);
  }, [visible, scheduleBubbleHide]);

  // Update thought calmly when scrolling into a new section
  useEffect(() => {
    if (!visible) return undefined;
    let lastId = 'hero';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && SECTION_FACTS[entry.target.id] && entry.target.id !== lastId) {
            const id = entry.target.id;
            lastId = id;
            setActiveSection(id);
            flashBubble(SECTION_FACTS[id][0]);
          }
        });
      },
      { threshold: 0.35 }
    );

    document.querySelectorAll('section[id]').forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [visible, flashBubble]);

  if (!visible) {
    return (
      <button
        type="button"
        className="companion-restore-pill"
        onClick={() => onToggleVisible(true)}
        aria-label="Summon Mini-Khanak"
      >
        <img
          src="/companion-figurine.jpg"
          alt=""
          className="restore-thumb"
          aria-hidden="true"
        />
        <span>Mini-Khanak</span>
      </button>
    );
  }

  const handleNextFact = () => {
    const pool = [...(SECTION_FACTS[activeSection] || []), ...FUN_FACTS];
    const nextIdx = (factIndex + 1) % pool.length;
    setFactIndex(nextIdx);
    flashBubble(pool[nextIdx]);
  };

  return (
    <aside
      className="companion-dock"
      aria-label="Mini-Khanak mascot"
      onMouseEnter={() => {
        hoveredRef.current = true;
        clearTimeout(hideTimerRef.current);
        setBubbleVisible(true);
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        scheduleBubbleHide();
      }}
    >
      {/* Compact thought bubble stacked directly above Mini-Khanak's head so it doesn't crowd page width */}
      <div className={`companion-bubble ${bubbleVisible ? 'open' : 'closed'}`}>
        <div className="companion-bubble-head">
          <span className="companion-name">Mini-Khanak</span>
          <div className="companion-mini-actions">
            <button
              type="button"
              onClick={handleNextFact}
              title="Next fun fact"
              aria-label="Next fun fact"
            >
              <Sparkles size={11} />
              <span>Fact</span>
            </button>
            <button
              type="button"
              onClick={() => setBubbleVisible(false)}
              title="Dismiss bubble"
              aria-label="Dismiss bubble"
            >
              <X size={12} />
            </button>
          </div>
        </div>
        <p className="companion-fact">{factText}</p>
      </div>

      {/* Large Floating Mascot Figurine */}
      <div className="mascot-wrap">
        <button
          type="button"
          className="mascot-hide-btn"
          onClick={() => onToggleVisible(false)}
          title="Minimize Mini-Khanak"
          aria-label="Minimize Mini-Khanak"
        >
          <X size={12} />
        </button>

        <button
          type="button"
          className="companion-actor"
          onClick={handleNextFact}
          title="Click Mini-Khanak for a fun fact"
          aria-label="Click Mini-Khanak for a fun fact"
        >
          <img
            src="/companion-figurine.jpg"
            alt="Mini Khanak Mascot"
            className="companion-img"
          />
          <span className="companion-tap-pill">tap for fact</span>
        </button>
      </div>
    </aside>
  );
};

export default Companion;
