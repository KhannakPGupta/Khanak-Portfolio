import { useState } from 'react';
import {
  Award,
  Briefcase,
  Sparkles,
  Brain,
  Building2,
  TrendingUp,
} from 'lucide-react';
import Tilt3D from './Tilt3D';
import './Experience.css';

// Chronological 2022 -> Present across the Horizontal Wave Timeline
const EXPERIENCES = [
  {
    id: 'paryavaran',
    num: '01',
    row: 'top',
    colSpan: 'col-1-3',
    date: 'Mar 2022 – Mar 2024',
    shortDate: '2022 – 2024',
    title: 'Head, Environment Club',
    organization: 'The Shriram Millennium School, Faridabad',
    tone: 'copper',
    icon: <Award size={15} />,
    promotion: null,
    summary:
      "2-yr elected Head & youngest ICSE sustainability panelist; partnered with Saahas & Swechha NGOs for the city's first campus e-waste bin and a recycled butterfly garden.",
  },
  {
    id: 'envision',
    num: '02',
    row: 'bottom',
    colSpan: 'col-2-4',
    date: 'Sep 2025 – Jun 2026',
    shortDate: "Sep '25 – Jun '26",
    title: 'AI/ML Trainee & Volunteer',
    organization: 'Team Envision · SRMIST',
    tone: 'emerald',
    icon: <Briefcase size={15} />,
    promotion: null,
    summary:
      'Built and trained machine learning models supporting applied AI/ML team projects and collaborated in structured sessions on production-ready workflows.',
  },
  {
    id: 'insider',
    num: '03',
    row: 'top',
    colSpan: 'col-3-5',
    date: 'Aug 2026 – Present',
    shortDate: "Aug '26 – Now",
    title: 'AI/ML Lead',
    organization: 'SRM Insider Community',
    tone: 'copper',
    icon: <Sparkles size={15} />,
    promotion: "Promoted from AI/ML Member (Apr – Aug '26)",
    summary:
      'Direct end-to-end applied ML projects across shared datasets and organize regular AI/ML workshops strengthening community engineering fundamentals.',
  },
  {
    id: 'urop',
    num: '04',
    row: 'bottom',
    colSpan: 'col-4-6',
    date: 'Sep 2026 – Present',
    shortDate: "Sep '26 – Now",
    title: 'UROP Researcher',
    organization: 'Dept. of Computational Intelligence, SRMIST',
    tone: 'emerald',
    icon: <Brain size={15} />,
    promotion: null,
    summary:
      'Designing a privacy-preserving on-device Federated Learning & TinyML health companion under Dr. Vinston Raja R. for heat-wave and high-AQI early alerts.',
  },
  {
    id: 'placfvs',
    num: '05',
    row: 'top',
    colSpan: 'col-5-7',
    date: 'Oct 2026 – Present',
    shortDate: "Oct '26 – Now",
    title: 'Corporate Member',
    organization: "SRM Placfv's · Official Placement Team",
    tone: 'emerald',
    icon: <Building2 size={15} />,
    promotion: null,
    summary:
      'Facilitate corporate relations, recruiter outreach, and campus placement drive coordination under the SRMIST Career Center.',
  },
];

const NODE_POSITIONS = [16.67, 33.33, 50, 66.67, 83.33];

const Experience = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const activeIdx = hoveredId
    ? EXPERIENCES.findIndex((e) => e.id === hoveredId)
    : EXPERIENCES.length - 1;
  const beamWidth = NODE_POSITIONS[activeIdx] ?? 83.33;

  const renderCard = (exp) => {
    const isHi = hoveredId === exp.id;
    const isDim = hoveredId !== null && !isHi;

    return (
      <div
        key={exp.id}
        className={`wave-card-slot ${exp.row} ${exp.colSpan} ${isHi ? 'is-active' : ''} ${
          isDim ? 'is-dim' : ''
        }`}
        onMouseEnter={() => setHoveredId(exp.id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        <div
          className={`wave-stem ${exp.row} ${exp.tone} ${isHi ? 'is-active' : ''}`}
          aria-hidden="true"
        />

        <Tilt3D
          maxTilt={4}
          glareColor={
            exp.tone === 'copper'
              ? 'rgba(217, 119, 54, 0.14)'
              : 'rgba(16, 185, 129, 0.14)'
          }
          className={`slab wave-card ${exp.tone} ${exp.promotion ? 'has-promo' : ''} ${
            isHi ? 'is-active' : ''
          }`}
        >
          <div className="wave-card-inner">
            <div className="wave-card-head">
              <span className={`wave-date ${exp.tone}`}>{exp.shortDate}</span>
              <span className={`wave-icon-chip ${exp.tone}`} aria-hidden="true">
                {exp.icon}
              </span>
            </div>

            <div className="wave-title-block">
              <h3 className="wave-title">{exp.title}</h3>
              <p className="wave-org">{exp.organization}</p>
            </div>

            {exp.promotion && (
              <div className="wave-promo-pill">
                <TrendingUp size={12} />
                <span>{exp.promotion}</span>
              </div>
            )}

            <p className="wave-summary">{exp.summary}</p>
          </div>
        </Tilt3D>
      </div>
    );
  };

  return (
    <section id="experience" className="section experience-section">
      {/* Consistent Editorial Topbar matching About, Tech Stack & Research */}
      <div className="exp-topbar reveal-on-scroll">
        <span className="section-kicker exp-kicker">05 — Experience &amp; Leadership</span>
        <div className="exp-rule" aria-hidden="true" />
        <span className="exp-topbar-hint">2022 ──→ Present · All milestones at a glance</span>
      </div>

      <div className="exp-heading-row reveal-on-scroll">
        <h2 className="section-heading">Trajectory so far</h2>
        <p className="exp-subhint">
          Hover any milestone to trace the timeline — from sustainability leadership to AI/ML &amp; campus outreach
        </p>
      </div>

      {/* DESKTOP: 6-Column Alternating Horizontal Wave Timeline */}
      <div className="wave-timeline-desktop reveal-on-scroll">
        {/* TOP ROW: Cards 01, 03, 05 */}
        <div className="wave-row wave-row-top">
          {EXPERIENCES.filter((e) => e.row === 'top').map(renderCard)}
        </div>

        {/* CENTRAL HORIZONTAL GLOWING AXIS WITH 5 ALIGNED NODES */}
        <div className="wave-axis-band" aria-hidden="true">
          <div className="wave-rail-track">
            <div
              className="wave-rail-fill"
              style={{ width: `${beamWidth}%` }}
            />
          </div>

          <div className="wave-nodes-grid">
            {EXPERIENCES.map((exp) => {
              const isHi = hoveredId === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  tabIndex={-1}
                  className={`wave-node-slot ${exp.colSpan}`}
                  onMouseEnter={() => setHoveredId(exp.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <span
                    className={`wave-node ${exp.tone} ${
                      exp.promotion ? 'promoted' : ''
                    } ${isHi ? 'is-active' : ''}`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* BOTTOM ROW: Cards 02, 04 */}
        <div className="wave-row wave-row-bottom">
          {EXPERIENCES.filter((e) => e.row === 'bottom').map(renderCard)}
        </div>
      </div>

      {/* MOBILE / TABLET: Clean Chronological Single-Spine Fallback */}
      <div className="wave-timeline-mobile reveal-on-scroll">
        <div className="wave-mobile-rail" aria-hidden="true" />
        {[...EXPERIENCES].reverse().map((exp) => (
          <div key={exp.id} className="wave-mobile-item">
            <span className={`wave-mobile-dot ${exp.tone} ${exp.promotion ? 'promoted' : ''}`} />
            <div className={`slab wave-card ${exp.tone} ${exp.promotion ? 'has-promo' : ''}`}>
              <div className="wave-card-inner">
                <div className="wave-card-head">
                  <span className={`wave-date ${exp.tone}`}>{exp.date}</span>
                  <span className={`wave-icon-chip ${exp.tone}`} aria-hidden="true">
                    {exp.icon}
                  </span>
                </div>
                <div className="wave-title-block">
                  <h3 className="wave-title">{exp.title}</h3>
                  <p className="wave-org">{exp.organization}</p>
                </div>
                {exp.promotion && (
                  <div className="wave-promo-pill">
                    <TrendingUp size={12} />
                    <span>{exp.promotion}</span>
                  </div>
                )}
                <p className="wave-summary">{exp.summary}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
