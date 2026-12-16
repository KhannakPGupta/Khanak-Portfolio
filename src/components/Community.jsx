import { ArrowUpRight, Globe2 } from 'lucide-react';
import Tilt3D from './Tilt3D';
import './Community.css';

const ORBIT_NODES = [
  { id: 'workshops', x: 76, y: 60, label: 'Workshops', tone: '#34D399' },
  { id: 'mentorship', x: 184, y: 34, label: 'Mentorship', tone: '#D97736' },
  { id: 'cohort', x: 294, y: 62, label: 'Global Cohort', tone: '#34D399' },
];

const HUB = { x: 184, y: 124 };

const Community = () => {
  return (
    <section id="community" className="section community-section">
      <div className="comm-topbar reveal-on-scroll">
        <span className="section-kicker comm-kicker">08 — Community</span>
        <div className="comm-rule" aria-hidden="true" />
        <span className="comm-topbar-hint">Women in Tech · Since Jul 2026</span>
      </div>

      <Tilt3D
        maxTilt={3}
        glareColor="rgba(16, 185, 129, 0.14)"
        className="slab comm-band reveal-on-scroll"
      >
        <div className="comm-band-inner">
          {/* LEFT: Concise Narrative */}
          <div className="comm-text-col">
            <div className="comm-meta-row">
              <span className="comm-status-pill">
                <i className="comm-pulse-dot" aria-hidden="true" />
                MEMBER · JUL 2026 – PRESENT
              </span>
              <span className="comm-global-tag">
                <Globe2 size={12} /> Global Network
              </span>
            </div>

            <h2 className="comm-headline">
              Rewriting <span className="comm-accent">The Code</span>
            </h2>

            <p className="comm-copy">
              Selected for a global community of college and early-career women
              in technology — growing through technical workshops, mentorship,
              and peer engineering circles, and bringing that collaborative
              energy back to campus.
            </p>

            <div className="comm-foot-row">
              <a
                href="https://rewritingthecode.org/"
                target="_blank"
                rel="noreferrer"
                className="comm-link"
              >
                rewritingthecode.org <ArrowUpRight size={13} />
              </a>
              <span className="comm-tags-inline">
                Workshops · Mentorship · Global Cohort
              </span>
            </div>
          </div>

          {/* RIGHT: Single Immersive Orbital Signal Visual */}
          <div className="comm-visual-col" aria-hidden="true">
            <svg viewBox="0 0 368 164" className="comm-orbit-svg">
              <defs>
                <radialGradient id="commGlow" cx="50%" cy="76%" r="60%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#080B0A" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect x="0" y="0" width="368" height="164" fill="url(#commGlow)" />

              {/* Subtle curved global latitude rings */}
              <path
                d="M 24 134 Q 184 74 344 134"
                fill="none"
                stroke="rgba(243, 242, 236, 0.08)"
                strokeDasharray="3 6"
              />
              <path
                d="M 48 86 Q 184 26 320 86"
                fill="none"
                stroke="rgba(243, 242, 236, 0.07)"
                strokeDasharray="3 6"
              />

              {/* Luminous curved signal arcs from Chennai to global nodes */}
              {ORBIT_NODES.map((n) => {
                const ctrlX = (HUB.x + n.x) / 2;
                const ctrlY = Math.min(HUB.y, n.y) - 22;
                const d = `M ${HUB.x} ${HUB.y} Q ${ctrlX} ${ctrlY} ${n.x} ${n.y}`;
                return (
                  <g key={n.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={n.tone}
                      strokeOpacity="0.34"
                      strokeWidth="1.4"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#F3F2EC"
                      strokeOpacity="0.58"
                      strokeWidth="1.4"
                      className="comm-arc-pulse"
                    />
                  </g>
                );
              })}

              {/* Orbiting global nodes */}
              {ORBIT_NODES.map((n) => (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="11"
                    fill={n.tone}
                    fillOpacity="0.12"
                  />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="4.5"
                    fill="#0B1210"
                    stroke={n.tone}
                    strokeWidth="1.8"
                  />
                  <text
                    x={n.x}
                    y={n.y - 12}
                    textAnchor="middle"
                    fill="#B8C4BE"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, Consolas, monospace"
                  >
                    {n.label}
                  </text>
                </g>
              ))}

              {/* Chennai Hub */}
              <circle
                cx={HUB.x}
                cy={HUB.y}
                r="14"
                fill="rgba(16, 185, 129, 0.16)"
                stroke="rgba(52, 211, 153, 0.48)"
                strokeWidth="1"
              />
              <circle cx={HUB.x} cy={HUB.y} r="5" fill="#34D399" />
              <text
                x={HUB.x}
                y={HUB.y + 22}
                textAnchor="middle"
                fill="#8F9C96"
                fontSize="10"
                fontFamily="JetBrains Mono, Consolas, monospace"
              >
                CHENNAI ↔ GLOBAL
              </text>
            </svg>
          </div>
        </div>
      </Tilt3D>
    </section>
  );
};

export default Community;
