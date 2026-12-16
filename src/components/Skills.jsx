import { useState } from 'react';
import Tilt3D from './Tilt3D';
import './Skills.css';

const PILLARS = [
  {
    id: 'ml',
    num: '01',
    title: 'AI & Machine Learning',
    tone: 'emerald',
    skills: [
      {
        id: 'xgboost',
        name: 'XGBoost & Scikit-Learn',
        short: 'XGBoost',
        freq: 'Daily',
        proof: 'Strategy & geopolitical risk forecasting engines reaching R² 0.97.',
        projects: ['The Last CEO', 'GeoImpact', 'Bike Rental'],
        x: 116,
        y: 86,
      },
      {
        id: 'llms',
        name: 'LLMs, RAG & Gemini',
        short: 'LLMs & RAG',
        freq: 'Daily',
        proof: 'Grounded multimodal assistants & local vector retrieval workflows.',
        projects: ['FridgeMind', 'SRM Insider AI', 'Yukti-AI'],
        x: 252,
        y: 62,
      },
      {
        id: 'cv',
        name: 'OpenCV & PaddleOCR',
        short: 'Vision / OCR',
        freq: 'Frequent',
        proof: 'Card deskewing, OCR parsing & real-time visual inventory pipelines.',
        projects: ['CardSnap AI', 'FridgeMind'],
        x: 368,
        y: 92,
      },
      {
        id: 'shap',
        name: 'Explainable AI (SHAP)',
        short: 'SHAP',
        freq: 'Frequent',
        proof: 'Glass-box feature attributions so predictions clearly explain their call.',
        projects: ['The Last CEO', 'GeoImpact'],
        x: 74,
        y: 158,
      },
      {
        id: 'pytorch',
        name: 'PyTorch & Federated AI',
        short: 'PyTorch',
        freq: 'Frequent',
        proof: 'Privacy-preserving on-device health AI research under UROP.',
        projects: ['UROP Health AI'],
        x: 194,
        y: 150,
      },
      {
        id: 'nlp',
        name: 'NLP & Recommenders',
        short: 'NLP',
        freq: 'Frequent',
        proof: 'TF-IDF ranking, semantic similarity & ESG claim verification.',
        projects: ['Green-Wash Verifier', 'Movie Recommender'],
        x: 318,
        y: 158,
      },
    ],
  },
  {
    id: 'lang',
    num: '02',
    title: 'Languages & Data',
    tone: 'copper',
    skills: [
      {
        id: 'python',
        name: 'Python',
        short: 'Python',
        freq: 'Daily',
        proof: 'Primary language across every ML model, research pipeline & FastAPI backend.',
        projects: ['All AI/ML & Backend Systems'],
        x: 252,
        y: 224,
      },
      {
        id: 'ts',
        name: 'TypeScript & JavaScript',
        short: 'TS / JS',
        freq: 'Daily',
        proof: 'Interactive React frontends, live simulators & spatial web interfaces.',
        projects: ['The Last CEO', 'CardSnap AI', 'Portfolio'],
        x: 468,
        y: 224,
      },
      {
        id: 'cpp',
        name: 'C & C++',
        short: 'C / C++',
        freq: 'Frequent',
        proof: '180+ LeetCode problems solved & core computer science foundations.',
        projects: ['180+ LeetCode', 'Core CS'],
        x: 84,
        y: 256,
      },
      {
        id: 'sql',
        name: 'SQL & SQLite (FTS5)',
        short: 'SQL / FTS5',
        freq: 'Frequent',
        proof: 'Sub-millisecond local full-text search & structured analytical stores.',
        projects: ['FridgeMind', 'UROP Health AI'],
        x: 334,
        y: 278,
      },
      {
        id: 'htmlcss',
        name: 'HTML5 & CSS3',
        short: 'HTML / CSS',
        freq: 'Frequent',
        proof: 'Editorial typography, glass-surface layouts & calm 3D interactions.',
        projects: ['Portfolio', 'CardSnap AI', 'FridgeMind'],
        x: 476,
        y: 294,
      },
      {
        id: 'java',
        name: 'Java',
        short: 'Java',
        freq: 'Occasional',
        proof: 'Object-oriented architecture & core software engineering coursework.',
        projects: ['STEP Tic-Tac-Toe'],
        x: 76,
        y: 330,
      },
    ],
  },
  {
    id: 'frameworks',
    num: '03',
    title: 'Frameworks & Libraries',
    tone: 'emerald',
    skills: [
      {
        id: 'fastapi',
        name: 'FastAPI',
        short: 'FastAPI',
        freq: 'Daily',
        proof: 'Async Python inference APIs connecting trained ML models to React apps.',
        projects: ['The Last CEO', 'FridgeMind', 'CardSnap AI'],
        x: 374,
        y: 212,
      },
      {
        id: 'react',
        name: 'React',
        short: 'React',
        freq: 'Daily',
        proof: 'Responsive product interfaces, live dashboards & 3D web experiences.',
        projects: ['The Last CEO', 'FridgeMind', 'CardSnap AI'],
        x: 472,
        y: 154,
      },
      {
        id: 'streamlit',
        name: 'Streamlit',
        short: 'Streamlit',
        freq: 'Daily',
        proof: 'Rapid interactive ML workbenches & real-time risk / ESG dashboards.',
        projects: ['GeoImpact', 'Green-Wash Verifier', 'Movie Recommender'],
        x: 186,
        y: 330,
      },
      {
        id: 'pandas',
        name: 'Pandas & NumPy',
        short: 'Pandas',
        freq: 'Daily',
        proof: 'Feature engineering, cleaning & high-speed vectorized computation.',
        projects: ['GeoImpact', 'The Last CEO', 'Bike Rental'],
        x: 144,
        y: 212,
      },
      {
        id: 'plotly',
        name: 'Plotly & Matplotlib',
        short: 'Plotly',
        freq: 'Frequent',
        proof: 'Interactive SHAP attributions, diagnostic curves & telemetry charts.',
        projects: ['GeoImpact', 'Green-Wash Verifier'],
        x: 126,
        y: 382,
      },
      {
        id: 'networkx',
        name: 'NetworkX & ChromaDB',
        short: 'Chroma / NX',
        freq: 'Frequent',
        proof: 'Supply-chain entity graphs & vector databases powering RAG search.',
        projects: ['Green-Wash Verifier', 'SRM Insider AI'],
        x: 298,
        y: 338,
      },
    ],
  },
  {
    id: 'tools',
    num: '04',
    title: 'Platforms & Tools',
    tone: 'copper',
    skills: [
      {
        id: 'git',
        name: 'Git & GitHub',
        short: 'Git / GitHub',
        freq: 'Daily',
        proof: 'Version control, collaborative PRs & leading SRM Insider repositories.',
        projects: ['All Open-Source & Team Repos'],
        x: 238,
        y: 386,
      },
      {
        id: 'jupyter',
        name: 'Jupyter Notebook',
        short: 'Jupyter',
        freq: 'Daily',
        proof: 'Exploratory analysis, model benchmarking & SHAP evaluation.',
        projects: ['GeoImpact', 'Bike Rental', 'Movie Recommender'],
        x: 164,
        y: 276,
      },
      {
        id: 'apis',
        name: 'REST & Gemini APIs',
        short: 'APIs',
        freq: 'Daily',
        proof: 'Integrating Gemini 2.0, TMDB & Google Sheets automation pipelines.',
        projects: ['FridgeMind', 'SRM Insider AI', 'Green-Wash Verifier'],
        x: 462,
        y: 68,
      },
      {
        id: 'vercel',
        name: 'Vercel & Streamlit Cloud',
        short: 'Vercel',
        freq: 'Frequent',
        proof: 'Instant CI/CD deployments for production frontends & live ML demos.',
        projects: ['The Last CEO', 'CardSnap AI', 'GeoImpact'],
        x: 474,
        y: 366,
      },
      {
        id: 'ollama',
        name: 'Ollama & AWS PartyRock',
        short: 'Ollama',
        freq: 'Frequent',
        proof: 'Local Gemma-2B inference & rapid cloud GenAI prototyping.',
        projects: ['SRM Insider AI', 'Yukti-AI'],
        x: 378,
        y: 380,
      },
    ],
  },
];

const ALL_SKILLS = PILLARS.flatMap((pillar) =>
  pillar.skills.map((skill) => ({
    ...skill,
    pillarId: pillar.id,
    pillarTitle: pillar.title,
    tone: pillar.tone,
  }))
);

const SKILL_MAP = Object.fromEntries(ALL_SKILLS.map((s) => [s.id, s]));

const EDGES = [
  ['python', 'xgboost'],
  ['python', 'llms'],
  ['python', 'cv'],
  ['python', 'pytorch'],
  ['python', 'nlp'],
  ['python', 'fastapi'],
  ['python', 'pandas'],
  ['python', 'streamlit'],
  ['python', 'sql'],
  ['python', 'jupyter'],
  ['python', 'git'],
  ['xgboost', 'shap'],
  ['xgboost', 'pandas'],
  ['shap', 'pandas'],
  ['shap', 'plotly'],
  ['shap', 'pytorch'],
  ['llms', 'apis'],
  ['llms', 'networkx'],
  ['llms', 'ollama'],
  ['llms', 'fastapi'],
  ['cv', 'fastapi'],
  ['cv', 'react'],
  ['nlp', 'networkx'],
  ['nlp', 'streamlit'],
  ['nlp', 'plotly'],
  ['fastapi', 'react'],
  ['fastapi', 'sql'],
  ['fastapi', 'apis'],
  ['fastapi', 'vercel'],
  ['react', 'ts'],
  ['react', 'htmlcss'],
  ['react', 'vercel'],
  ['ts', 'vercel'],
  ['pandas', 'jupyter'],
  ['pandas', 'plotly'],
  ['streamlit', 'plotly'],
  ['streamlit', 'vercel'],
  ['networkx', 'ollama'],
  ['networkx', 'apis'],
  ['cpp', 'pytorch'],
  ['cpp', 'git'],
  ['java', 'git'],
];

const TRACE_PROJECTS = [
  {
    id: 'ceo',
    name: 'The Last CEO',
    desc: 'Explainable business strategy forecasting app',
    skills: ['python', 'xgboost', 'shap', 'pandas', 'fastapi', 'react', 'ts', 'vercel'],
  },
  {
    id: 'fridge',
    name: 'FridgeMind',
    desc: 'Multimodal pantry vision & recipe RAG assistant',
    skills: ['python', 'llms', 'cv', 'sql', 'fastapi', 'react', 'htmlcss', 'apis'],
  },
  {
    id: 'cardsnap',
    name: 'CardSnap AI',
    desc: 'Real-time OCR card scanner & web dashboard',
    skills: ['python', 'cv', 'fastapi', 'react', 'ts', 'htmlcss', 'vercel'],
  },
  {
    id: 'geo',
    name: 'GeoImpact',
    desc: 'Geospatial risk forecasting & SHAP workbench',
    skills: ['python', 'xgboost', 'shap', 'pandas', 'plotly', 'streamlit', 'jupyter', 'vercel'],
  },
  {
    id: 'urop',
    name: 'UROP Health AI',
    desc: 'Privacy-preserving federated on-device health AI',
    skills: ['python', 'pytorch', 'shap', 'sql', 'cpp', 'git'],
  },
  {
    id: 'green',
    name: 'Green-Wash',
    desc: 'ESG sustainability & supply-chain graph auditor',
    skills: ['python', 'nlp', 'networkx', 'plotly', 'streamlit', 'apis', 'vercel'],
  },
];

const Skills = () => {
  const [activeSkillId, setActiveSkillId] = useState('xgboost');
  const [activeProjectId, setActiveProjectId] = useState(null);

  const activeProject = activeProjectId
    ? TRACE_PROJECTS.find((p) => p.id === activeProjectId)
    : null;
  const activeSkill = SKILL_MAP[activeSkillId] || ALL_SKILLS[0];

  const litSet = new Set();
  if (activeProject) {
    activeProject.skills.forEach((id) => litSet.add(id));
  } else {
    litSet.add(activeSkillId);
    EDGES.forEach(([a, b]) => {
      if (a === activeSkillId) litSet.add(b);
      if (b === activeSkillId) litSet.add(a);
    });
  }

  const handleHoverSkill = (id) => {
    if (!activeProjectId && activeSkillId !== id) {
      setActiveSkillId(id);
    }
  };

  const handleSelectSkill = (id) => {
    setActiveProjectId(null);
    setActiveSkillId(id);
  };

  const handleToggleProject = (id) => {
    setActiveProjectId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="skills" className="section skills-section">
      {/* Consistent Editorial Topbar matching About Me */}
      <div className="skills-topbar reveal-on-scroll">
        <span className="section-kicker skills-kicker">02 — Tech Stack</span>
        <div className="skills-rule" aria-hidden="true" />
        <div className="skills-legend">
          <span>
            <i className="legend-dot emerald" aria-hidden="true" /> Daily
          </span>
          <span className="legend-sep" aria-hidden="true">·</span>
          <span>
            <i className="legend-dot copper" aria-hidden="true" /> Frequent
          </span>
        </div>
      </div>

      <div className="skills-heading-row reveal-on-scroll">
        <h2 className="section-heading">What I know &amp; how it connects</h2>
        <p className="skills-subhint">
          Hover any tool card or node — or trace a shipped build across the constellation
        </p>
      </div>

      {/* Symmetrical Side-by-Side Split: 2x2 Clean Pillar Cards + Separate Live Constellation */}
      <div className="skills-split reveal-on-scroll">
        {/* LEFT: 4 Clean Symmetrical Obsidian Glass Pillar Cards */}
        <div className="skills-pillars-grid">
          {PILLARS.map((pillar) => {
            const hasHighlight = activeProject
              ? pillar.skills.some((s) => litSet.has(s.id))
              : pillar.skills.some((s) => s.id === activeSkillId);

            return (
              <Tilt3D
                key={pillar.id}
                maxTilt={4}
                glareColor={
                  pillar.tone === 'copper'
                    ? 'rgba(217, 119, 54, 0.14)'
                    : 'rgba(16, 185, 129, 0.14)'
                }
                className={`slab pillar-card ${pillar.tone} ${hasHighlight ? 'is-focused' : ''}`}
              >
                <div className="pillar-card-inner">
                  <div className="pillar-header">
                    <div className="pillar-title-group">
                      <span className={`pillar-num ${pillar.tone}`}>{pillar.num}</span>
                      <h3 className="pillar-title">{pillar.title}</h3>
                    </div>
                    <span className="pillar-count">{pillar.skills.length}</span>
                  </div>

                  <div className="pillar-pills">
                    {pillar.skills.map((skill) => {
                      const isPrimary = !activeProject && skill.id === activeSkillId;
                      const isLit = litSet.has(skill.id);
                      const isDaily = skill.freq === 'Daily';

                      return (
                        <button
                          key={skill.id}
                          type="button"
                          className={`tool-pill ${pillar.tone} ${
                            isPrimary ? 'is-primary' : ''
                          } ${isLit ? 'is-lit' : 'is-dim'} ${
                            activeProject && isLit ? 'is-project' : ''
                          }`}
                          onMouseEnter={() => handleHoverSkill(skill.id)}
                          onFocus={() => handleHoverSkill(skill.id)}
                          onClick={() => handleSelectSkill(skill.id)}
                        >
                          <span
                            className={`pill-dot ${isDaily ? 'emerald' : 'copper'}`}
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Tilt3D>
            );
          })}
        </div>

        {/* RIGHT: Dedicated Separate Neural Constellation Card */}
        <div
          className={`slab constellation-card ${
            activeProject ? 'mode-project' : 'mode-skill'
          }`}
        >
          <div className="constellation-head">
            <div>
              <span className="constellation-kicker">How They Connect</span>
              <p className="constellation-sub">
                Live ecosystem map synced with your stack cards
              </p>
            </div>
            <span className="constellation-badge">
              <i className="live-dot" aria-hidden="true" />
              Live sync
            </span>
          </div>

          <div className="constellation-stage">
            <svg
              viewBox="24 28 516 382"
              className="constellation-svg"
              role="img"
              aria-label="Interactive neural constellation showing connections between Khanak's tech stack"
            >
              {EDGES.map(([aId, bId]) => {
                const a = SKILL_MAP[aId];
                const b = SKILL_MAP[bId];
                const activeEdge = activeProject
                  ? litSet.has(aId) && litSet.has(bId)
                  : aId === activeSkillId || bId === activeSkillId;

                return (
                  <line
                    key={`${aId}-${bId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className={`c-edge ${activeEdge ? 'active' : ''} ${
                      activeProject && activeEdge ? 'copper' : ''
                    }`}
                  />
                );
              })}

              {ALL_SKILLS.map((skill) => {
                const isPrimary = !activeProject && skill.id === activeSkillId;
                const isLit = litSet.has(skill.id);
                const useCopper =
                  (activeProject && isLit) || (!activeProject && skill.tone === 'copper');
                const color = useCopper ? '#D97736' : '#34D399';
                const radius = isPrimary ? 8.5 : skill.freq === 'Daily' ? 5.8 : 4.8;

                return (
                  <g
                    key={skill.id}
                    className={`c-node ${isLit ? 'is-lit' : 'is-dim'}`}
                    onMouseEnter={() => handleHoverSkill(skill.id)}
                    onClick={() => handleSelectSkill(skill.id)}
                  >
                    {isPrimary && (
                      <circle
                        className="c-pulse"
                        cx={skill.x}
                        cy={skill.y}
                        r={15}
                        stroke={color}
                      />
                    )}
                    <circle cx={skill.x} cy={skill.y} r={radius + 8} fill="transparent" />
                    <circle
                      cx={skill.x}
                      cy={skill.y}
                      r={radius}
                      fill={isPrimary ? color : '#0b110f'}
                      stroke={isLit ? color : 'rgba(243, 242, 236, 0.28)'}
                      strokeWidth={isPrimary ? 2 : 1.35}
                    />
                    <text
                      x={skill.x}
                      y={skill.y + radius + 13}
                      textAnchor="middle"
                      className={`c-label ${isPrimary ? 'is-primary' : ''}`}
                    >
                      {skill.short}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Fixed-height Readout Bar (Zero layout jump on hover) */}
          <div className="constellation-readout">
            {activeProject ? (
              <div className="readout-project">
                <div className="readout-top">
                  <div className="readout-title-row">
                    <span className="readout-tag copper">BUILD PATH</span>
                    <span className="readout-name">{activeProject.name}</span>
                  </div>
                  <button
                    type="button"
                    className="readout-reset"
                    onClick={() => setActiveProjectId(null)}
                  >
                    Reset
                  </button>
                </div>
                <p className="readout-copy">
                  {activeProject.desc} ·{' '}
                  <span className="readout-projects">
                    {activeProject.skills.length} connected tools
                  </span>
                </p>
              </div>
            ) : (
              <div className="readout-skill">
                <div className="readout-top">
                  <div className="readout-title-row">
                    <span className="readout-name">{activeSkill.name}</span>
                    <span className={`readout-tag ${activeSkill.tone}`}>
                      {activeSkill.freq}
                    </span>
                  </div>
                  <span className="readout-count">
                    {Math.max(0, litSet.size - 1)} connected
                  </span>
                </div>
                <p className="readout-copy">
                  {activeSkill.proof}{' '}
                  <span className="readout-projects">
                    {activeSkill.projects.join(' · ')}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Project Trace Pills */}
          <div className="constellation-trace">
            <span className="trace-label">TRACE</span>
            <div className="trace-pills">
              {TRACE_PROJECTS.map((proj) => {
                const isOn = activeProjectId === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    className={`trace-pill ${isOn ? 'active' : ''}`}
                    onClick={() => handleToggleProject(proj.id)}
                  >
                    {proj.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
