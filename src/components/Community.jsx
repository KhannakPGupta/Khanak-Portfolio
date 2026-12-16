import { useState } from 'react';
import { ArrowUpRight, Globe2, Sparkles, Users, Compass } from 'lucide-react';
import Tilt3D from './Tilt3D';
import './Community.css';

const RTC_PILLARS = [
  {
    id: 'workshops',
    num: '01',
    label: 'TECHNICAL WORKSHOPS',
    title: 'Sharpening real-world engineering craft',
    desc: 'Participating in hands-on technical workshops spanning AI/ML, systems design, and modern software workflows alongside peers worldwide.',
    tone: 'emerald',
    icon: <Sparkles size={15} />,
    node: { x: 112, y: 54, short: 'Workshops' },
  },
  {
    id: 'mentorship',
    num: '02',
    label: 'MENTORSHIP CIRCLES',
    title: 'Learning from women leading in tech',
    desc: 'Connecting with experienced engineers, researchers, and early-career mentors who share candid guidance on research, internships, and growth.',
    tone: 'copper',
    icon: <Compass size={15} />,
    node: { x: 244, y: 36, short: 'Mentorship' },
  },
  {
    id: 'network',
    num: '03',
    label: 'GLOBAL PEER NETWORK',
    title: 'Growing with a worldwide cohort',
    desc: 'Selected for a global community of early-career women in computing — bringing that collaborative energy back to my campus teams at SRMIST.',
    tone: 'emerald',
    icon: <Users size={15} />,
    node: { x: 374, y: 58, short: 'Global Cohort' },
  },
];

const HUB = { x: 244, y: 128 };

const Community = () => {
  const [activeId, setActiveId] = useState('workshops');
  const activePillar = RTC_PILLARS.find((p) => p.id === activeId) || RTC_PILLARS[0];

  return (
    <section id="community" className="section community-section">
      {/* Consistent Editorial Topbar */}
      <div className="comm-topbar reveal-on-scroll">
        <span className="section-kicker comm-kicker">08 — Community</span>
        <div className="comm-rule" aria-hidden="true" />
        <span className="comm-topbar-hint">Rewriting The Code · Active since Jul 2026</span>
      </div>

      {/* Symmetrical Flush Split: Editorial Narrative Left + Interactive Global Mesh & Pillars Right */}
      <div className="comm-split-grid reveal-on-scroll">
        {/* LEFT: Editorial Story Card */}
        <Tilt3D
          maxTilt={3.5}
          glareColor="rgba(16, 185, 129, 0.14)"
          className="slab comm-story-card"
        >
          <div className="comm-story-inner">
            <div className="comm-story-main">
              <div className="comm-badges">
                <span className="comm-status-pill">
                  <i className="comm-pulse-dot" aria-hidden="true" />
                  MEMBER · JUL 2026 – PRESENT
                </span>
                <span className="comm-global-tag">
                  <Globe2 size={12} /> Women in Tech
                </span>
              </div>

              <h2 className="comm-headline">
                Rewriting <span className="comm-accent">The Code</span>
              </h2>

              <p className="comm-copy">
                Selected to join <strong>Rewriting The Code (RTC)</strong> — a
                premier global community empowering college and early-career
                women in technology. Beyond building models and writing code,
                being part of RTC surrounds me with builders, mentors, and
                industry peers who push each other to think bigger and ship
                with purpose.
              </p>

              <p className="comm-copy subtle">
                Whether joining technical sessions, exchanging feedback across
                time zones, or carrying that inclusive energy into my AI/ML
                workshops at SRM Insider, community is a core part of how I grow
                as an engineer.
              </p>
            </div>

            <div className="comm-story-footer">
              <a
                href="https://rewritingthecode.org/"
                target="_blank"
                rel="noreferrer"
                className="comm-link-cta"
              >
                About Rewriting The Code <ArrowUpRight size={14} />
              </a>
              <span className="comm-route-note">CHENNAI ↔ GLOBAL NETWORK</span>
            </div>
          </div>
        </Tilt3D>

        {/* RIGHT: Interactive Global Connection Visual + 3 Linked Pillar Strips */}
        <div className="comm-right-col">
          {/* Interactive Orbital Network Mesh */}
          <div className="slab comm-mesh-card">
            <div className="comm-mesh-head">
              <span className="comm-mesh-kicker">GLOBAL SIGNAL MAP</span>
              <span className={`comm-mesh-active ${activePillar.tone}`}>
                {activePillar.node.short}
              </span>
            </div>

            <svg
              viewBox="0 0 488 158"
              className="comm-mesh-svg"
              role="img"
              aria-label="Interactive Rewriting The Code global network connecting Chennai to Workshops, Mentorship, and Global Cohort"
            >
              {/* Subtle orbital latitude arcs */}
              <path
                d="M 48 134 Q 244 74 440 134"
                fill="none"
                stroke="rgba(243, 242, 236, 0.07)"
                strokeDasharray="3 6"
              />
              <path
                d="M 74 88 Q 244 26 414 88"
                fill="none"
                stroke="rgba(243, 242, 236, 0.06)"
                strokeDasharray="3 6"
              />

              {/* Curved glowing arcs from Chennai hub to each RTC pillar */}
              {RTC_PILLARS.map((p) => {
                const isOn = p.id === activeId;
                const col = p.tone === 'copper' ? '#D97736' : '#34D399';
                const ctrlX = (HUB.x + p.node.x) / 2;
                const ctrlY = Math.min(HUB.y, p.node.y) - 24;
                const pathD = `M ${HUB.x} ${HUB.y} Q ${ctrlX} ${ctrlY} ${p.node.x} ${p.node.y}`;
                return (
                  <g key={p.id}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={col}
                      strokeOpacity={isOn ? '0.78' : '0.18'}
                      strokeWidth={isOn ? '2' : '1.2'}
                      className="comm-arc"
                    />
                    {isOn && (
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#F3F2EC"
                        strokeWidth="1.5"
                        strokeOpacity="0.7"
                        className="comm-arc-pulse"
                      />
                    )}
                  </g>
                );
              })}

              {/* 3 Interactive Pillar Nodes */}
              {RTC_PILLARS.map((p) => {
                const isOn = p.id === activeId;
                const col = p.tone === 'copper' ? '#D97736' : '#34D399';
                return (
                  <g
                    key={p.id}
                    className="comm-svg-node"
                    onMouseEnter={() => setActiveId(p.id)}
                    onClick={() => setActiveId(p.id)}
                  >
                    {isOn && (
                      <circle
                        cx={p.node.x}
                        cy={p.node.y}
                        r="14"
                        fill={col}
                        fillOpacity="0.16"
                        stroke={col}
                        strokeWidth="1.1"
                      />
                    )}
                    <circle cx={p.node.x} cy={p.node.y} r="20" fill="transparent" />
                    <circle
                      cx={p.node.x}
                      cy={p.node.y}
                      r={isOn ? '6.5' : '4.8'}
                      fill={isOn ? col : '#0B1210'}
                      stroke={col}
                      strokeWidth="1.8"
                    />
                    <text
                      x={p.node.x}
                      y={p.node.y - 14}
                      textAnchor="middle"
                      fill={isOn ? '#F3F2EC' : '#8C9791'}
                      fontSize="11"
                      fontFamily="JetBrains Mono, Consolas, monospace"
                      fontWeight={isOn ? '700' : '500'}
                    >
                      {p.node.short}
                    </text>
                  </g>
                );
              })}

              {/* Home Hub Node: SRMIST · Chennai */}
              <circle
                cx={HUB.x}
                cy={HUB.y}
                r="13"
                fill="rgba(16, 185, 129, 0.14)"
                stroke="rgba(52, 211, 153, 0.5)"
                strokeWidth="1"
              />
              <circle cx={HUB.x} cy={HUB.y} r="5.5" fill="#34D399" />
              <text
                x={HUB.x}
                y={HUB.y + 22}
                textAnchor="middle"
                fill="#A4B0AA"
                fontSize="10.5"
                fontFamily="JetBrains Mono, Consolas, monospace"
              >
                SRMIST · CHENNAI
              </text>
            </svg>
          </div>

          {/* 3 Bidirectionally Linked Interactive Strips */}
          <div className="comm-strips">
            {RTC_PILLARS.map((p) => {
              const isOn = p.id === activeId;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`comm-strip ${p.tone} ${isOn ? 'active' : ''}`}
                  onMouseEnter={() => setActiveId(p.id)}
                  onFocus={() => setActiveId(p.id)}
                  onClick={() => setActiveId(p.id)}
                >
                  <div className="comm-strip-top">
                    <span className={`comm-strip-kicker ${p.tone}`}>
                      {p.icon} {p.num} · {p.label}
                    </span>
                    <span className={`comm-strip-dot ${p.tone}`} aria-hidden="true" />
                  </div>
                  <h3 className="comm-strip-title">{p.title}</h3>
                  <p className="comm-strip-desc">{p.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
