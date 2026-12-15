import { useEffect, useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import './Companion.css';

const SECTION_FACTS = {
  hero: [
    'Hi! I speak 4 languages — try clicking EN, HI, DE, or ES in the greeting above!',
    'I’m holding my little glowing glass-box cube — click me anytime for more fun facts!',
  ],
  about: [
    'In school, I was elected Environment Club Head for 2 years and built a recycled butterfly garden with Swechha NGO.',
    'Fun fact: I was the youngest speaker at an ICSE panel on sustainability in schools!',
  ],
  skills: [
    'Python & XGBoost daily, backed by 180+ LeetCode problems solved and a 9.88 CGPA.',
    'I love bridging research & engineering — from PyTorch TinyML to FastAPI and React.',
  ],
  projects: [
    'Spin the 3D ring and play with the live sliders inside the front card — every project is interactive!',
    "The Last CEO won 'Best Project' & 'Best Team Lead' across 30+ builders, holding Rank #1 in every phase.",
  ],
  research: [
    'My UROP Health Companion runs on-device Federated Learning — 0 KB of raw biometrics ever leave the phone.',
    'Try sliding the AQI & heart-rate sensors here to watch the early-warning strain score react!',
  ],
  experience: [
    "Promoted from AI/ML Member to AI/ML Lead at SRM Insider in 4 months, and joined SRM Placfv's Corporate team!",
    'I’m also a selected member of Rewriting The Code (RTC), a global community of early-career women in tech.',
  ],
  education: [
    'Maintaining a 9.88 CGPA in B.Tech CSE at SRMIST Kattankulathur (Class of 2029).',
    'Completed the DeepLearning.AI & Stanford University Machine Learning Specialization.',
  ],
  contact: [
    'Click Copy next to kg2878@srmist.edu.in to reach out in one click — always open to AI/ML roles & research!',
    'Pro tip: Press ⌘K (or Ctrl+K) anywhere on the site to jump to any section or project.',
  ],
};

const FUN_FACTS = [
  'I speak 4 languages: English & Hindi (fluent), plus German & Spanish (intermediate)!',
  'I partnered with Saahas NGO to install my city’s first campus e-waste bin.',
  'Built a recycled-material butterfly garden with Swechha Organization during my 2 years as Environment Head.',
  'FridgeMind turns a single messy fridge photo into chef-grade zero-waste recipes in ~3 seconds!',
  'GeoImpact Risk Engine hits R² = 0.97 (RMSE 0.088) across 2,160 APAC geopolitical shock scenarios.',
  'CardSnap AI parses business cards in ~5 seconds using OpenCV + PaddleOCR with 0.85+ fuzzy duplicate matching.',
  'I also built Yukti-AI on AWS PartyRock to help rural women micro-entrepreneurs stress-test business plans.',
  'Big believer in “glass-box” AI — SHAP explainability powers both The Last CEO and GeoImpact.',
  'Movie Recommendation System searches 45,000+ movies using TF-IDF cosine similarity + live TMDB discovery.',
  'Green-Wash Verifier models multi-leg supply chains as NetworkX graphs to flag greenwashing claims.',
  'Currently solving 180+ LeetCode problems while leading applied ML workshops at SRM Insider Community.',
  'At SRM Placfv’s (Corporate), I help coordinate recruiter relations and campus placement drives.',
];

const Companion = ({ visible, onToggleVisible }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const [factText, setFactText] = useState(SECTION_FACTS.hero[0]);
  const [factIndex, setFactIndex] = useState(0);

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
        <span>Summon Mini-Khanak</span>
      </button>
    );
  }

  const handleNextFact = () => {
    const pool = [...(SECTION_FACTS[activeSection] || []), ...FUN_FACTS];
    const nextIdx = (factIndex + 1) % pool.length;
    setFactIndex(nextIdx);
    setFactText(pool[nextIdx]);
  };

  return (
    <aside className="companion-dock" aria-label="Mini-Khanak interactive guide">
      <div className="companion-bubble">
        <div className="companion-bubble-head">
          <span className="companion-name">Mini-Khanak</span>
          <div className="companion-mini-actions">
            <button
              type="button"
              onClick={handleNextFact}
              title="Show another fun fact"
              aria-label="Show another fun fact"
            >
              <Sparkles size={12} />
              <span>Fact</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleVisible(false)}
              title="Hide Mini-Khanak"
              aria-label="Hide Mini-Khanak"
            >
              <X size={13} />
            </button>
          </div>
        </div>
        <p className="companion-fact">{factText}</p>
      </div>

      <button
        type="button"
        className="companion-actor"
        onClick={handleNextFact}
        title="Click Mini-Khanak for a fun fact"
        aria-label="Click Mini-Khanak for a fun fact"
      >
        <img
          src="/companion-figurine.jpg"
          alt="Mini Khanak Figurine"
          className="companion-img"
        />
        <span className="companion-tap-pill">tap me</span>
      </button>
    </aside>
  );
};

export default Companion;
