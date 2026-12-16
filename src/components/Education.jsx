import { useState } from 'react';
import { MapPin, Calendar } from 'lucide-react';
import Tilt3D from './Tilt3D';
import './Education.css';

const INSTITUTIONS = [
  {
    id: 'srm',
    period: 'Aug 2025 – May 2029',
    location: 'Kattankulathur, Chennai',
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'SRM Institute of Science and Technology',
    badge: '9.88 CGPA',
    tone: 'emerald',
    highlights: [
      'UROP Health AI Researcher',
      'AI/ML Lead · SRM Insider',
      "Corporate Member · SRM Placfv's",
    ],
  },
  {
    id: 'tsms',
    period: 'Apr 2015 – Mar 2025',
    location: 'Faridabad, Haryana',
    degree: 'Higher Secondary, Computer Science',
    school: 'The Shriram Millennium School',
    badge: '10 Years',
    tone: 'copper',
    highlights: [
      'Head, Environment Club (2 yrs)',
      'Youngest ICSE Panel Speaker',
      'Saahas & Swechha NGO Drives',
    ],
  },
];

const GAUGE_RADIUS = 88;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;
const CGPA_OFFSET = GAUGE_CIRCUMFERENCE * (1 - 0.988);

const Education = () => {
  const [focusedId, setFocusedId] = useState('srm');

  return (
    <section id="education" className="section education-section">
      {/* Consistent Editorial Topbar */}
      <div className="edu-topbar reveal-on-scroll">
        <span className="section-kicker edu-kicker">06 — Education</span>
        <div className="edu-rule" aria-hidden="true" />
        <span className="edu-topbar-hint">Academic foundation · Faridabad → Chennai</span>
      </div>

      {/* Circular Orbital 9.88 CGPA Gauge Left + Two Flush Institution Cards Right */}
      <div className="edu-editorial-grid reveal-on-scroll">
        {/* LEFT: Sculpted Circular Orbital CGPA Gauge (No Rectangle Box) */}
        <div className="edu-orbital-col">
          <div className="edu-orbital-ring-wrap">
            <div className="edu-orbital-halo" aria-hidden="true" />

            <svg
              viewBox="0 0 220 220"
              className="edu-orbital-svg"
              role="img"
              aria-label="Current CGPA 9.88 out of 10 at SRMIST"
            >
              <defs>
                <linearGradient id="eduCgpaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34D399" />
                  <stop offset="42%" stopColor="#10B981" />
                  <stop offset="74%" stopColor="#D97736" />
                  <stop offset="100%" stopColor="#F3B486" />
                </linearGradient>
                <linearGradient id="eduOuterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(52, 211, 153, 0.34)" />
                  <stop offset="100%" stopColor="rgba(217, 119, 54, 0.34)" />
                </linearGradient>
              </defs>

              {/* Outer fine orbital tick circle */}
              <circle
                cx="110"
                cy="110"
                r="102"
                fill="none"
                stroke="url(#eduOuterGrad)"
                strokeWidth="1"
                strokeDasharray="3 7"
              />

              {/* Dark circular obsidian disc */}
              <circle
                cx="110"
                cy="110"
                r="82"
                fill="rgba(10, 16, 13, 0.9)"
                stroke="rgba(243, 242, 236, 0.08)"
                strokeWidth="1"
              />

              {/* Background gauge track */}
              <circle
                cx="110"
                cy="110"
                r={GAUGE_RADIUS}
                fill="none"
                stroke="rgba(243, 242, 236, 0.08)"
                strokeWidth="7"
              />

              {/* Glowing 98.8% CGPA orbital arc */}
              <circle
                cx="110"
                cy="110"
                r={GAUGE_RADIUS}
                fill="none"
                stroke="url(#eduCgpaGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={GAUGE_CIRCUMFERENCE.toFixed(1)}
                strokeDashoffset={CGPA_OFFSET.toFixed(1)}
                transform="rotate(-90 110 110)"
                className="edu-orbital-arc"
              />
            </svg>

            <div className="edu-orbital-center">
              <span className="edu-orbital-kicker">CURRENT CGPA</span>
              <span className="edu-orbital-value">9.88</span>
              <span className="edu-orbital-scale">OUT OF 10.0</span>
            </div>
          </div>

          <div className="edu-orbital-caption">
            <span className="edu-orbital-degree">B.Tech CSE · SRMIST &apos;29</span>
            <div className="edu-progress-track">
              <div className="edu-progress-fill" />
            </div>
            <div className="edu-progress-labels">
              <span>AUG 2025</span>
              <span className="emerald">IN PROGRESS</span>
              <span>MAY 2029</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Two Flush-Aligned Interactive Institution Cards */}
        <div className="edu-schools-col">
          {INSTITUTIONS.map((inst) => {
            const isFocused = focusedId === inst.id;
            return (
              <Tilt3D
                key={inst.id}
                maxTilt={4}
                glareColor={
                  inst.tone === 'copper'
                    ? 'rgba(217, 119, 54, 0.14)'
                    : 'rgba(16, 185, 129, 0.14)'
                }
                className={`slab edu-inst-card ${inst.tone} ${isFocused ? 'is-focused' : ''}`}
              >
                <div
                  className="edu-inst-inner"
                  onMouseEnter={() => setFocusedId(inst.id)}
                >
                  <div className="edu-inst-top">
                    <div className="edu-inst-meta">
                      <span className={`edu-inst-period ${inst.tone}`}>
                        <Calendar size={12} /> {inst.period}
                      </span>
                      <span className="edu-inst-loc">
                        <MapPin size={12} /> {inst.location}
                      </span>
                    </div>
                    <span className={`edu-inst-badge ${inst.tone}`}>{inst.badge}</span>
                  </div>

                  <div className="edu-inst-copy">
                    <h3 className="edu-inst-degree">{inst.school}</h3>
                    <p className="edu-inst-school">{inst.degree}</p>
                  </div>

                  <div className="edu-inst-highlights">
                    {inst.highlights.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </Tilt3D>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
