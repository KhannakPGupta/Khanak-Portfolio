import { Users, Lightbulb, RefreshCw, Mic, Globe2 } from 'lucide-react';
import Tilt3D from './Tilt3D';
import './About.css';

const STRENGTHS = [
  {
    title: 'Leadership & Ownership',
    desc: 'Promoted to AI/ML Lead at SRM Insider; Corporate Member at SRM Placfv’s.',
    icon: <Users size={18} />,
    tone: 'emerald',
  },
  {
    title: 'Glass-Box Problem Solving',
    desc: 'Building interpretable ML models (XGBoost + SHAP) people can trust, not black boxes.',
    icon: <Lightbulb size={18} />,
    tone: 'copper',
  },
  {
    title: 'End-to-End Velocity',
    desc: 'Shipping full pipelines—from datasets & PyTorch to FastAPI, React, and Streamlit.',
    icon: <RefreshCw size={18} />,
    tone: 'emerald',
  },
  {
    title: 'Public Speaking & Impact',
    desc: 'Youngest speaker at an ICSE sustainability panel; technical workshop organizer.',
    icon: <Mic size={18} />,
    tone: 'copper',
  },
];

const SHAP_TRAITS = [
  { label: 'Applied ML Rigor (XGBoost · PyTorch · SHAP)', value: 94, tone: 'emerald' },
  { label: 'Full-Stack Shipping (FastAPI · React · OCR)', value: 89, tone: 'copper' },
  { label: 'Community & Corporate Leadership', value: 86, tone: 'emerald' },
  { label: 'Curiosity & Sustainability Mindset', value: 82, tone: 'copper' },
];

const LANGUAGES = [
  { name: 'English', level: 'Fluent' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'German', level: 'Intermediate' },
  { name: 'Spanish', level: 'Intermediate' },
];

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">01 / Profile</span>
          <h2 className="section-heading">About Me</h2>
        </div>
        <p className="section-subtitle">
          Combining analytical machine learning depth with clean product engineering and community leadership.
        </p>
      </div>

      <div className="about-grid">
        {/* LEFT SLAB: Personal Narrative + SHAP Trait Breakdown */}
        <Tilt3D maxTilt={4} className="slab about-slab reveal-on-scroll">
          <div className="about-story">
            <p>
              I&apos;m <strong>Khanak Gupta</strong>, a Computer Science Engineering student at{' '}
              <strong>SRM Institute of Science and Technology (9.88 CGPA)</strong> focused on
              Artificial Intelligence, Machine Learning, and practical systems that solve real problems.
            </p>
            <p>
              I build end-to-end AI applications spanning <strong>predictive modeling, multimodal vision, RAG, OCR, and recommender systems</strong>—with a strong emphasis on explainability (&ldquo;glass-box&rdquo; AI) and privacy-preserving on-device intelligence.
            </p>
            <p>
              Outside of shipping models, I lead applied ML initiatives as <strong>AI/ML Lead at SRM Insider Community</strong>, coordinate industry recruiter relations with <strong>SRM Placfv&apos;s</strong>, and carry forward my passion for environmental sustainability.
            </p>
          </div>

          <div className="shap-panel">
            <div className="shap-header">
              <span className="mono-label">SHAP Feature Importance (Me)</span>
              <span className="shap-legend">+positive contribution</span>
            </div>
            <div className="shap-bars">
              {SHAP_TRAITS.map((trait) => (
                <div key={trait.label} className="shap-row">
                  <div className="shap-row-meta">
                    <span>{trait.label}</span>
                    <span className={`shap-score ${trait.tone}`}>
                      +{(trait.value / 100).toFixed(2)}
                    </span>
                  </div>
                  <div className="shap-track">
                    <div
                      className={`shap-fill ${trait.tone}`}
                      style={{ width: `${trait.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Tilt3D>

        {/* RIGHT SLAB: Core Strengths + 4 Languages */}
        <Tilt3D maxTilt={4} className="slab about-slab reveal-on-scroll">
          <div className="strengths-header">
            <h3 className="about-card-title">Core Strengths</h3>
            <p className="about-card-sub">
              Beyond algorithms, the principles I bring to research labs, hackathons, and engineering teams.
            </p>
          </div>

          <div className="strengths-list">
            {STRENGTHS.map((item) => (
              <div key={item.title} className="strength-row">
                <div className={`strength-icon ${item.tone}`}>{item.icon}</div>
                <div className="strength-info">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="languages-strip">
            <div className="languages-title">
              <Globe2 size={15} />
              <span className="mono-label">Spoken Languages</span>
            </div>
            <div className="languages-pills">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="language-chip">
                  <span className="lang-chip-name">{lang.name}</span>
                  <span className="lang-chip-level">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
};

export default About;
