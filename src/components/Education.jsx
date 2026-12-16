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

      {/* Option C: Monumental 9.88 Editorial Anchor + Two Interactive School Cards */}
      <div className="edu-editorial-grid reveal-on-scroll">
        {/* LEFT: Monumental 9.88 CGPA Sculpture */}
        <Tilt3D
          maxTilt={4}
          glareColor="rgba(16, 185, 129, 0.16)"
          className="slab edu-monument-card"
        >
          <div className="edu-monument-inner">
            <span className="edu-monument-kicker">CURRENT CGPA · SRMIST</span>

            <div className="edu-monument-hero">
              <div className="edu-monument-num">9.88</div>
              <p className="edu-monument-sub">B.Tech CSE · Class of 2029</p>
            </div>

            <div className="edu-progress-block">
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
        </Tilt3D>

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
                    <h3 className="edu-inst-degree">{inst.degree}</h3>
                    <p className="edu-inst-school">{inst.school}</p>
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
