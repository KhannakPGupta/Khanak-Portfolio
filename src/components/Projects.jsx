import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Orbit,
  Play,
  ArrowUpRight,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Tilt3D from './Tilt3D';
import './Projects.css';

const PROJECTS = [
  {
    id: 'last-ceo',
    title: 'The Last CEO',
    category: 'AI Strategy Simulator',
    badge: 'R² 0.96 · Best Project',
    description:
      'Live XGBoost business-strategy simulator (~200k rows, 8 engineered features) forecasting quarterly decisions through 2035 with glass-box SHAP explainability.',
    techStack: ['Python', 'XGBoost', 'FastAPI', 'React', 'TypeScript', 'SHAP'],
    github: 'https://github.com/KhannakPGupta/The-Last-CEO',
    demo: 'https://the-last-ceo-eight.vercel.app',
  },
  {
    id: 'geoimpact',
    title: 'GeoImpact Risk Engine',
    category: 'Geopolitical ML',
    badge: 'R² 0.97 · 2,160 Scenarios',
    description:
      'Simulates geopolitical energy shocks cascading across APAC supply chains, forecasting inflation, GDP, and import-cost risk with XGBoost, K-Means, and SHAP.',
    techStack: ['Python', 'XGBoost', 'Streamlit', 'Plotly', 'SHAP', 'K-Means'],
    github: 'https://github.com/KhannakPGupta/GeoImpact-Risk-Engine',
    demo: 'https://geoimpact.streamlit.app/',
  },
  {
    id: 'fridgemind',
    title: 'FridgeMind',
    category: 'Multimodal AI',
    badge: '~3s · 4-Signal Ranker',
    description:
      'Zero-waste culinary AI turning one photo of a messy fridge into chef-grade recipes in ~3 seconds using Gemini 2.0 Vision, sub-ms SQLite FTS5, and chemistry swaps.',
    techStack: ['Python', 'FastAPI', 'React 19', 'Gemini 2.0', 'SQLite FTS5'],
    github: 'https://github.com/KhannakPGupta/FridgeMind',
    demo: '',
  },
  {
    id: 'cardsnap',
    title: 'CardSnap AI',
    category: 'Computer Vision & OCR',
    badge: '~5s · 0.85+ Fuzzy Match',
    description:
      'Full-stack business card scanner using OpenCV deskewing, PaddleOCR, heuristic parsing, human-in-the-loop review, and real-time Google Sheets + Excel sync.',
    techStack: ['Python', 'FastAPI', 'React', 'OpenCV', 'PaddleOCR', 'Sheets API'],
    github: 'https://github.com/KhannakPGupta/CardSnap',
    demo: 'https://cardsnap-delta.vercel.app',
  },
  {
    id: 'movie-rec',
    title: 'Movie Recommendation System',
    category: 'NLP & Recommenders',
    badge: '45k+ Movies · Hybrid TF-IDF',
    description:
      'Hybrid recommendation engine pairing local TF-IDF content-based cosine similarity across 45,000+ movies with live TMDB API genre discovery.',
    techStack: ['Python', 'FastAPI', 'Streamlit', 'NLP', 'TF-IDF', 'TMDB API'],
    github: 'https://github.com/KhannakPGupta/Movie-Recommendation-System',
    demo: 'https://movies-recommendation-khannakpgupta.streamlit.app/',
  },
  {
    id: 'srm-insider-ai',
    title: 'SRM Insider AI',
    category: 'RAG & Local LLMs',
    badge: 'Gemma-2B · ChromaDB',
    description:
      'Private local RAG assistant built for SRM Insider using Gemma-2B via Ollama and ChromaDB vector retrieval over campus PDFs, web data, and club feeds.',
    techStack: ['Python', 'RAG', 'Ollama', 'ChromaDB', 'Streamlit'],
    github: 'https://github.com/KhannakPGupta/SRM-Insider-AI',
    demo: 'https://srm-insider-ai.streamlit.app/',
  },
  {
    id: 'green-wash',
    title: 'Green-Wash Verifier',
    category: 'Climate-Tech App',
    badge: 'NetworkX · ESG Audit',
    description:
      'Interactive climate-tech dashboard auditing multi-leg supply chains with NetworkX logistics graphs to quantify carbon footprints and flag greenwashing.',
    techStack: ['Python', 'Streamlit', 'Plotly', 'NetworkX', 'ESG'],
    github: 'https://github.com/KhannakPGupta/Green-Wash-Verifier',
    demo: 'https://green-wash-verifier.streamlit.app/',
  },
];

const MOVIE_SEEDS = {
  'Sci-Fi': ['Interstellar (0.94)', 'Arrival (0.91)', 'Ex Machina (0.89)'],
  'Thriller': ['Shutter Island (0.95)', 'Prisoners (0.92)', 'Zodiac (0.88)'],
  'Drama': ['Whiplash (0.93)', 'The Social Network (0.90)', 'Parasite (0.89)'],
};

const RAG_QUERIES = {
  'Hostel timings': 'ChromaDB hit (0.92): Gate curfew 9:00 PM; digital outpass via SRM portal.',
  'AI/ML club': 'ChromaDB hit (0.95): SRM Insider AI/ML sessions run weekly with shared Kaggle sets.',
};

const Projects = forwardRef((_, ref) => {
  const [viewMode, setViewMode] = useState('3d');
  const [frontIdx, setFrontIdx] = useState(0);

  // Interactive micro-simulator states right inside spinning project cards
  const [ceoSpend, setCeoSpend] = useState(72);
  const [oilShock, setOilShock] = useState(118);
  const [fridgeItems, setFridgeItems] = useState({
    Paneer: true,
    Spinach: true,
    Garlic: true,
    Tomato: false,
  });
  const [ocrParsed, setOcrParsed] = useState(false);
  const [movieGenre, setMovieGenre] = useState('Sci-Fi');
  const [ragTopic, setRagTopic] = useState('AI/ML club');
  const [shipMode, setShipMode] = useState('air');

  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const angleRef = useRef(0);
  const targetAngleRef = useRef(0);
  const dragState = useRef({ active: false, lastX: 0, totalDrag: 0 });

  const stepAngle = (Math.PI * 2) / PROJECTS.length;

  const spinTo = (idx) => {
    const n = PROJECTS.length;
    const current = ((-Math.round(targetAngleRef.current / stepAngle) % n) + n) % n;
    let diff = idx - current;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    targetAngleRef.current -= diff * stepAngle;
    setFrontIdx(idx);
  };

  useImperativeHandle(ref, () => ({
    focusProject(idx) {
      if (idx >= 0 && idx < PROJECTS.length) {
        setViewMode('3d');
        spinTo(idx);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
  }));

  // Smooth 60fps 3D Carousel animation loop (IntersectionObserver-gated)
  useEffect(() => {
    if (viewMode !== '3d') return undefined;
    let rafId = null;
    let isVisible = true;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    if (stageRef.current) observer.observe(stageRef.current);

    const tick = () => {
      if (isVisible && stageRef.current) {
        angleRef.current += (targetAngleRef.current - angleRef.current) * 0.075;
        const n = PROJECTS.length;
        const stageWidth = stageRef.current.clientWidth || 960;
        const radiusX = Math.min(365, stageWidth * 0.37);

        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          const theta = angleRef.current + (i / n) * Math.PI * 2;
          const sinT = Math.sin(theta);
          const cosT = Math.cos(theta);
          const x = sinT * radiusX;
          const z = (cosT - 1) * 230;
          const rotY = sinT * 31;
          const scale = 0.7 + (cosT + 1) * 0.15;
          const opacity = 0.18 + (cosT + 1) * 0.41;
          const isCenter = cosT > 0.88;

          card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          card.style.opacity = opacity.toFixed(2);
          card.style.zIndex = String(Math.round((cosT + 1) * 25));
          card.classList.toggle('is-center', isCenter);
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [viewMode]);

  const handlePointerDown = (e) => {
    if (e.target.closest('.mini-sim') || e.target.closest('a') || e.target.closest('button')) return;
    dragState.current = { active: true, lastX: e.clientX, totalDrag: 0 };
    stageRef.current?.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.lastX;
    dragState.current.totalDrag += Math.abs(dx);
    targetAngleRef.current += dx * 0.0058;
    dragState.current.lastX = e.clientX;
  };

  const handlePointerUp = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    const snapped = Math.round(targetAngleRef.current / stepAngle);
    targetAngleRef.current = snapped * stepAngle;
    const nextFront = ((-snapped % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    setFrontIdx(nextFront);
  };

  const renderMiniSimulator = (project) => {
    const stopProp = (e) => e.stopPropagation();

    if (project.id === 'last-ceo') {
      const prod = (12 + ceoSpend * 0.42).toFixed(1);
      const rev = (4.5 + ceoSpend * 0.23).toFixed(1);
      return (
        <div className="mini-sim" onPointerDown={stopProp} onClick={stopProp}>
          <div className="sim-row">
            <span className="sim-label">Live XGBoost Sim · AI Spend</span>
            <span className="sim-val emerald">{ceoSpend}%</span>
          </div>
          <input
            type="range"
            min="15"
            max="95"
            value={ceoSpend}
            onChange={(e) => setCeoSpend(Number(e.target.value))}
            className="obsidian-slider"
            aria-label="Adjust AI Spend"
          />
          <div className="sim-metrics">
            <div className="sim-chip">
              Prod: <strong className="emerald">+{prod}%</strong>
            </div>
            <div className="sim-chip">
              Rev: <strong className="copper">+{rev}%</strong>
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 'geoimpact') {
      const cpi = (2.1 + (oilShock - 70) * 0.058).toFixed(2);
      const risk = oilShock > 130 ? 'CRITICAL' : oilShock > 105 ? 'HIGH' : 'ELEVATED';
      return (
        <div className="mini-sim" onPointerDown={stopProp} onClick={stopProp}>
          <div className="sim-row">
            <span className="sim-label">APAC Oil Shock ($/bbl)</span>
            <span className="sim-val copper">${oilShock}</span>
          </div>
          <input
            type="range"
            min="75"
            max="150"
            value={oilShock}
            onChange={(e) => setOilShock(Number(e.target.value))}
            className="obsidian-slider copper"
            aria-label="Adjust Oil Shock Severity"
          />
          <div className="sim-metrics">
            <div className="sim-chip">
              CPI: <strong className="emerald">+{cpi}%</strong>
            </div>
            <div className="sim-chip">
              Tier: <strong className="copper">{risk}</strong>
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 'fridgemind') {
      const activeCount = Object.values(fridgeItems).filter(Boolean).length;
      const dish =
        fridgeItems.Paneer && fridgeItems.Spinach
          ? 'Palak Paneer Skillet'
          : fridgeItems.Tomato
          ? 'Charred Garlic Shakshuka'
          : 'Herb Skillet Stir-Fry';
      const matchPct = Math.min(99, 72 + activeCount * 7);
      return (
        <div className="mini-sim" onPointerDown={stopProp} onClick={stopProp}>
          <div className="sim-pills">
            {Object.entries(fridgeItems).map(([item, on]) => (
              <button
                key={item}
                type="button"
                className={`sim-toggle ${on ? 'active' : ''}`}
                onClick={() =>
                  setFridgeItems((prev) => ({ ...prev, [item]: !prev[item] }))
                }
              >
                {on ? '✓ ' : '+ '}
                {item}
              </button>
            ))}
          </div>
          <div className="sim-output">
            <span>{dish}</span>
            <strong className="emerald">{matchPct}% match</strong>
          </div>
        </div>
      );
    }

    if (project.id === 'cardsnap') {
      return (
        <div className="mini-sim" onPointerDown={stopProp} onClick={stopProp}>
          <div className="sim-row">
            <span className="sim-label">PaddleOCR Pipeline</span>
            <button
              type="button"
              className="sim-action-btn"
              onClick={() => setOcrParsed((prev) => !prev)}
            >
              {ocrParsed ? 'Reset' : 'Run OCR ▸'}
            </button>
          </div>
          <div className={`sim-terminal ${ocrParsed ? 'done' : ''}`}>
            {ocrParsed
              ? '✓ A. Rao · ML Lead · a.rao@acme.io (Synced Sheets)'
              : 'RAW: [tilted card] → click to run OpenCV + OCR'}
          </div>
        </div>
      );
    }

    if (project.id === 'movie-rec') {
      const picks = MOVIE_SEEDS[movieGenre];
      return (
        <div className="mini-sim" onPointerDown={stopProp} onClick={stopProp}>
          <div className="sim-pills">
            {Object.keys(MOVIE_SEEDS).map((genre) => (
              <button
                key={genre}
                type="button"
                className={`sim-toggle ${movieGenre === genre ? 'active' : ''}`}
                onClick={() => setMovieGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
          <div className="sim-terminal done">{picks.join(' · ')}</div>
        </div>
      );
    }

    if (project.id === 'srm-insider-ai') {
      return (
        <div className="mini-sim" onPointerDown={stopProp} onClick={stopProp}>
          <div className="sim-pills">
            {Object.keys(RAG_QUERIES).map((q) => (
              <button
                key={q}
                type="button"
                className={`sim-toggle ${ragTopic === q ? 'active' : ''}`}
                onClick={() => setRagTopic(q)}
              >
                {q}
              </button>
            ))}
          </div>
          <div className="sim-terminal done">{RAG_QUERIES[ragTopic]}</div>
        </div>
      );
    }

    // Green-Wash Verifier
    const isAir = shipMode === 'air';
    return (
      <div className="mini-sim" onPointerDown={stopProp} onClick={stopProp}>
        <div className="sim-pills">
          <button
            type="button"
            className={`sim-toggle ${isAir ? 'copper-active' : ''}`}
            onClick={() => setShipMode('air')}
          >
            Air Freight
          </button>
          <button
            type="button"
            className={`sim-toggle ${!isAir ? 'active' : ''}`}
            onClick={() => setShipMode('sea')}
          >
            Sea + Rail
          </button>
        </div>
        <div className="sim-output">
          <span>{isAir ? '48.6 kg CO₂e' : '6.2 kg CO₂e'}</span>
          <strong className={isAir ? 'copper' : 'emerald'}>
            {isAir ? 'FLAG: GREENWASH' : 'VERIFIED LOW'}
          </strong>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">03 / Interactive 3D Showcase</span>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subtitle">
            Drag the 3D ring to orbit through flagship systems—then test the live mini-simulator inside the front card.
          </p>
        </div>

        <div className="projects-controls">
          {viewMode === '3d' && (
            <>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => spinTo((frontIdx - 1 + PROJECTS.length) % PROJECTS.length)}
                aria-label="Spin to previous project"
              >
                <ChevronLeft size={16} /> Prev
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => spinTo((frontIdx + 1) % PROJECTS.length)}
                aria-label="Spin to next project"
              >
                Next <ChevronRight size={16} />
              </button>
            </>
          )}
          <button
            type="button"
            className="ctrl-btn accent"
            onClick={() => setViewMode((m) => (m === '3d' ? 'grid' : '3d'))}
          >
            {viewMode === '3d' ? (
              <>
                <LayoutGrid size={15} /> Grid View
              </>
            ) : (
              <>
                <Orbit size={15} /> 3D Spin View
              </>
            )}
          </button>
        </div>
      </div>

      {viewMode === '3d' ? (
        <div
          ref={stageRef}
          className="projects-spin-stage"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className="spin-floor-glow" aria-hidden="true" />

          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`spin-project-card ${idx === frontIdx ? 'is-center' : ''}`}
              onClick={() => {
                if (dragState.current.totalDrag > 8) return;
                if (idx !== frontIdx) spinTo(idx);
              }}
            >
              <div className="proj-top">
                <span className="proj-category">{project.category}</span>
                <span className="proj-badge">{project.badge}</span>
              </div>

              <h3 className="proj-title">{project.title}</h3>
              <p className="proj-desc">{project.description}</p>

              {renderMiniSimulator(project)}

              <ul className="proj-stack">
                {project.techStack.slice(0, 4).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="proj-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-btn outline"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <FaGithub size={15} /> Code
                </a>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid"
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    <Play size={14} /> Live Demo
                  </a>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid"
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    Explore <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}

          <div className="spin-dots" role="tablist" aria-label="Select project">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className={`spin-dot ${idx === frontIdx ? 'active' : ''}`}
                onClick={() => spinTo(idx)}
                aria-label={`Focus ${proj.title}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="projects-2d-grid">
          {PROJECTS.map((project) => (
            <Tilt3D key={project.id} maxTilt={5} className="slab grid-project-card">
              <div className="proj-top">
                <span className="proj-category">{project.category}</span>
                <span className="proj-badge">{project.badge}</span>
              </div>
              <h3 className="proj-title">{project.title}</h3>
              <p className="proj-desc">{project.description}</p>

              {renderMiniSimulator(project)}

              <ul className="proj-stack">
                {project.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="proj-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-btn outline"
                >
                  <FaGithub size={15} /> Code
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid"
                  >
                    <Play size={14} /> Live Demo
                  </a>
                )}
              </div>
            </Tilt3D>
          ))}
        </div>
      )}
    </section>
  );
});

Projects.displayName = 'Projects';

export default Projects;
