import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Orbit,
  Play,
  ArrowUpRight,
  X,
  Expand,
  CheckCircle2,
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
    role: 'Best Project & Best Team Lead (30+ Builders)',
    description:
      'Live XGBoost business-strategy simulator (~200k rows, 8 engineered features) forecasting quarterly decisions through 2035 with glass-box SHAP explainability.',
    problem:
      'Most business simulations rely on opaque, hard-coded formulas. I wanted executives and students to feel real AI adoption trade-offs through a live ML model that explains why every quarterly outcome moved.',
    metrics: [
      { value: 'R² 0.96', label: 'XGBoost Fit', tone: 'emerald' },
      { value: '~200k', label: 'Training Rows', tone: 'copper' },
      { value: '2025–35', label: 'Decision Horizon', tone: 'emerald' },
    ],
    architecture: [
      'Engineered 8 macroeconomic & capital-allocation features across ~200k simulated enterprise quarters.',
      'Served real-time XGBoost predictions + per-turn SHAP attributions through an async FastAPI backend.',
      'Built an interactive React + TypeScript executive console visualizing revenue, productivity, and risk drivers live.',
    ],
    highlights: [
      'Won both Best Project and Best Team Lead across 30+ builders.',
      'Glass-box SHAP breakdowns reveal exact feature impact after every quarterly decision.',
      'Deployed live on Vercel with instant turn-by-turn inference.',
    ],
    techStack: ['Python', 'XGBoost', 'FastAPI', 'React', 'TypeScript', 'SHAP', 'Pandas', 'Vercel'],
    github: 'https://github.com/KhannakPGupta/The-Last-CEO',
    demo: 'https://the-last-ceo-eight.vercel.app',
  },
  {
    id: 'geoimpact',
    title: 'GeoImpact Risk Engine',
    category: 'Geopolitical ML',
    badge: 'R² 0.97 · 2,160 Scenarios',
    role: 'End-to-End ML & Economic Modeling',
    description:
      'Simulates geopolitical energy shocks cascading across APAC supply chains, forecasting inflation, GDP, and import-cost risk with XGBoost, K-Means, and SHAP.',
    problem:
      'Energy disruptions in the Middle East ripple unevenly across Asia-Pacific economies. GeoImpact turns macroeconomic shock parameters into fast, explainable country-level risk forecasts.',
    metrics: [
      { value: 'R² 0.97', label: 'Forecast Accuracy', tone: 'emerald' },
      { value: '2,160', label: 'Shock Scenarios', tone: 'copper' },
      { value: 'APAC', label: 'Regional Scope', tone: 'emerald' },
    ],
    architecture: [
      'Modeled 2,160 cross-country energy shock scenarios linking oil price spikes to CPI, GDP, and import-cost exposure.',
      'Combined XGBoost regression with K-Means risk tiering and SHAP attribution plots for full transparency.',
      'Delivered an interactive Streamlit + Plotly workbench for side-by-side shock stress-testing.',
    ],
    highlights: [
      'Reaches R² 0.97 across inflation and import-cost cascade forecasts.',
      'Clusters APAC economies into actionable risk tiers (Elevated → High → Critical).',
      'Interactive Plotly curves make macroeconomic sensitivity readable in seconds.',
    ],
    techStack: ['Python', 'XGBoost', 'Streamlit', 'Plotly', 'SHAP', 'K-Means', 'Pandas', 'Jupyter'],
    github: 'https://github.com/KhannakPGupta/GeoImpact-Risk-Engine',
    demo: 'https://geoimpact.streamlit.app/',
  },
  {
    id: 'fridgemind',
    title: 'FridgeMind',
    category: 'Multimodal AI',
    badge: '~3s · 4-Signal Ranker',
    role: 'Full-Stack Multimodal AI System',
    description:
      'Zero-waste culinary AI turning one photo of a messy fridge into chef-grade recipes in ~3 seconds using Gemini 2.0 Vision, sub-ms SQLite FTS5, and chemistry swaps.',
    problem:
      'Household food waste often happens because people cannot quickly figure out what to cook with leftover ingredients. FridgeMind removes friction from photo capture to tailored dinner ideas.',
    metrics: [
      { value: '~3 sec', label: 'Photo → Recipes', tone: 'emerald' },
      { value: '< 1 ms', label: 'SQLite FTS5 Query', tone: 'copper' },
      { value: '4-Signal', label: 'Hybrid ML Ranker', tone: 'emerald' },
    ],
    architecture: [
      'Extracts messy fridge inventory from a single photo using Gemini 2.0 Vision structured parsing.',
      'Queries a local recipe corpus in sub-millisecond time via SQLite FTS5 full-text indexing.',
      'Scores candidate dishes with a 4-signal hybrid ranker plus smart culinary chemistry ingredient substitutions.',
    ],
    highlights: [
      'Zero-waste workflow prioritizes perishable ingredients already in your fridge.',
      'Suggests flavor-compatible chemistry swaps when a single pantry item is missing.',
      'Built on FastAPI + React 19 for a snappy, consumer-ready experience.',
    ],
    techStack: ['Python', 'FastAPI', 'React 19', 'Gemini 2.0', 'SQLite FTS5', 'Computer Vision', 'NLP'],
    github: 'https://github.com/KhannakPGupta/FridgeMind',
    demo: '',
  },
  {
    id: 'cardsnap',
    title: 'CardSnap AI',
    category: 'Computer Vision & OCR',
    badge: '~5s · 0.85+ Fuzzy Match',
    role: 'Full-Stack CV & Automation Build',
    description:
      'Full-stack business card scanner using OpenCV deskewing, PaddleOCR, heuristic parsing, human-in-the-loop review, and real-time Google Sheets + Excel sync.',
    problem:
      'Manually typing stacks of networking business cards into spreadsheets is slow and error-prone. CardSnap automates image cleanup, structured contact extraction, and live CRM/sheet syncing.',
    metrics: [
      { value: '~5 sec', label: 'Scan → Sheet Sync', tone: 'emerald' },
      { value: '0.85+', label: 'Fuzzy Dedupe Score', tone: 'copper' },
      { value: 'HITL', label: 'Inline Review UI', tone: 'emerald' },
    ],
    architecture: [
      'Preprocesses tilted camera captures with OpenCV perspective deskewing and contrast normalization.',
      'Runs PaddleOCR text detection followed by heuristic entity parsing for names, titles, emails, and phones.',
      'Streams structured records through a React review step before syncing directly to Google Sheets & Excel.',
    ],
    highlights: [
      'Handles tilted, low-contrast real-world business cards reliably.',
      'Fuzzy matching (0.85+ threshold) prevents duplicate contact entries automatically.',
      'Human-in-the-loop edit step guarantees clean spreadsheet records every time.',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'OpenCV', 'PaddleOCR', 'Sheets API', 'Vercel'],
    github: 'https://github.com/KhannakPGupta/CardSnap',
    demo: 'https://cardsnap-delta.vercel.app',
  },
  {
    id: 'movie-rec',
    title: 'Movie Recommendation System',
    category: 'NLP & Recommenders',
    badge: '45k+ Movies · Hybrid TF-IDF',
    role: 'Hybrid NLP Recommender & API',
    description:
      'Hybrid recommendation engine pairing local TF-IDF content-based cosine similarity across 45,000+ movies with live TMDB API genre discovery.',
    problem:
      'Static movie datasets go stale quickly, while API-only search misses nuanced plot similarity. Combining local TF-IDF vectors with live TMDB metadata delivers both speed and freshness.',
    metrics: [
      { value: '45k+', label: 'Indexed Movies', tone: 'emerald' },
      { value: 'TF-IDF', label: 'Cosine Similarity', tone: 'copper' },
      { value: 'Hybrid', label: 'Local + Live TMDB', tone: 'emerald' },
    ],
    architecture: [
      'Vectorized plot overviews, genres, and cast metadata across 45,000+ titles using TF-IDF & cosine similarity.',
      'Exposed fast similarity lookups via FastAPI paired with live TMDB API poster, rating, and genre enrichment.',
      'Wrapped both pipelines into a clean Streamlit discovery app deployed on Streamlit Cloud.',
    ],
    highlights: [
      'Instant similarity scoring across 45,000+ films without cold-start lag.',
      'Blends content-based NLP relevance with live trending and genre filters from TMDB.',
      'Clean modular separation between FastAPI inference service and Streamlit UI.',
    ],
    techStack: ['Python', 'FastAPI', 'Streamlit', 'NLP', 'TF-IDF', 'Scikit-Learn', 'TMDB API'],
    github: 'https://github.com/KhannakPGupta/Movie-Recommendation-System',
    demo: 'https://movies-recommendation-khannakpgupta.streamlit.app/',
  },
  {
    id: 'srm-insider-ai',
    title: 'SRM Insider AI',
    category: 'RAG & Local LLMs',
    badge: 'Gemma-2B · ChromaDB',
    role: 'AI/ML Lead · SRM Insider Community',
    description:
      'Private local RAG assistant built for SRM Insider using Gemma-2B via Ollama and ChromaDB vector retrieval over campus PDFs, web data, and club feeds.',
    problem:
      'Students waste hours hunting through scattered campus PDFs, club posts, and portals for everyday answers. SRM Insider AI centralizes campus knowledge while running privately on local weights.',
    metrics: [
      { value: 'Local', label: 'Gemma-2B via Ollama', tone: 'emerald' },
      { value: 'ChromaDB', label: 'Vector Retrieval', tone: 'copper' },
      { value: 'Multi-Src', label: 'PDFs · Web · Feeds', tone: 'emerald' },
    ],
    architecture: [
      'Ingested and chunked campus PDFs, scraped web pages, and SRM Insider community announcements.',
      'Indexed dense semantic embeddings in ChromaDB for high-precision grounded context retrieval.',
      'Connected retrieval chunks to local Gemma-2B inference through Ollama with a Streamlit chat interface.',
    ],
    highlights: [
      'Runs fully locally via Ollama — zero paid LLM API dependency or data leakage.',
      'Grounded RAG citations cut down hallucinations on campus schedules and club info.',
      'Built for real student workflows inside the SRM Insider Community.',
    ],
    techStack: ['Python', 'RAG', 'Ollama', 'Gemma-2B', 'ChromaDB', 'Streamlit', 'Web Scraping'],
    github: 'https://github.com/KhannakPGupta/SRM-Insider-AI',
    demo: 'https://srm-insider-ai.streamlit.app/',
  },
  {
    id: 'green-wash',
    title: 'Green-Wash Verifier',
    category: 'Climate-Tech App',
    badge: 'NetworkX · ESG Audit',
    role: 'Climate-Tech & Graph Analytics',
    description:
      'Interactive climate-tech dashboard auditing multi-leg supply chains with NetworkX logistics graphs to quantify carbon footprints and flag greenwashing.',
    problem:
      'Brands frequently market products as "eco-friendly" while hiding high-emission air freight legs in their supply chain. Green-Wash Verifier models every logistics hop to surface true CO₂e impact.',
    metrics: [
      { value: 'NetworkX', label: 'Supply Graph', tone: 'emerald' },
      { value: 'Multi-Leg', label: 'CO₂e Accounting', tone: 'copper' },
      { value: 'ESG Flag', label: 'Greenwash Audit', tone: 'emerald' },
    ],
    architecture: [
      'Modeled origin-to-consumer shipping routes as weighted multi-leg directed graphs in NetworkX.',
      'Computed per-leg carbon emissions across air, sea, rail, and road transport modes.',
      'Visualized route hotspots and automated greenwashing flags inside an interactive Streamlit + Plotly app.',
    ],
    highlights: [
      'Exposes hidden high-carbon air-freight legs behind vague sustainability claims.',
      'Lets users compare alternate low-emission sea/rail corridors interactively.',
      'Connects my sustainability leadership background directly with data engineering.',
    ],
    techStack: ['Python', 'Streamlit', 'Plotly', 'NetworkX', 'ESG Analytics', 'Data Visualization'],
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
  const [detailIdx, setDetailIdx] = useState(null);

  // Interactive micro-simulator states shared seamlessly between cards & detail modal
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

  // Keyboard navigation & scroll lock when Project Detail Dossier is open
  useEffect(() => {
    if (detailIdx === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDetailIdx(null);
      } else if (e.key === 'ArrowRight') {
        setDetailIdx((prev) => (prev === null ? null : (prev + 1) % PROJECTS.length));
      } else if (e.key === 'ArrowLeft') {
        setDetailIdx((prev) =>
          prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailIdx]);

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

  const openDetails = (idx) => {
    setDetailIdx(idx);
    if (viewMode === '3d' && idx !== frontIdx) {
      spinTo(idx);
    }
  };

  const stepModalProject = (delta) => {
    if (detailIdx === null) return;
    const nextIdx = (detailIdx + delta + PROJECTS.length) % PROJECTS.length;
    setDetailIdx(nextIdx);
    if (viewMode === '3d') {
      spinTo(nextIdx);
    }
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

  const activeDetail = detailIdx !== null ? PROJECTS[detailIdx] : null;

  return (
    <section id="projects" className="section projects-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">03 — Interactive 3D Showcase</span>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subtitle">
            Drag the 3D ring to explore, test the live mini-simulator, or click any project to open its full case study.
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
                if (idx !== frontIdx) {
                  spinTo(idx);
                } else {
                  openDetails(idx);
                }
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
                {project.techStack.length > 4 && (
                  <li className="stack-more">+{project.techStack.length - 4}</li>
                )}
              </ul>

              <div className="proj-actions three-col">
                <button
                  type="button"
                  className="proj-btn details"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    openDetails(idx);
                  }}
                >
                  <Expand size={13} /> Details
                </button>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-btn outline"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaGithub size={14} /> Code
                </a>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Play size={13} /> Demo
                  </a>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Repo <ArrowUpRight size={13} />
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
          {PROJECTS.map((project, idx) => (
            <Tilt3D
              key={project.id}
              maxTilt={5}
              onClick={() => openDetails(idx)}
              className="slab grid-project-card clickable-card"
            >
              <div className="proj-top">
                <span className="proj-category">{project.category}</span>
                <span className="proj-badge">{project.badge}</span>
              </div>
              <h3 className="proj-title">{project.title}</h3>
              <p className="proj-desc">{project.description}</p>

              {renderMiniSimulator(project)}

              <ul className="proj-stack">
                {project.techStack.slice(0, 5).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="proj-actions three-col">
                <button
                  type="button"
                  className="proj-btn details"
                  onClick={(e) => {
                    e.stopPropagation();
                    openDetails(idx);
                  }}
                >
                  <Expand size={13} /> Details
                </button>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-btn outline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaGithub size={14} /> Code
                </a>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Play size={13} /> Demo
                  </a>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Repo <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </Tilt3D>
          ))}
        </div>
      )}

      {/* OBSIDIAN PROJECT CASE-STUDY MODAL */}
      {activeDetail && (
        <div
          className="proj-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="proj-modal-title"
          onClick={() => setDetailIdx(null)}
        >
          <div
            className="slab proj-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Header */}
            <div className="proj-modal-header">
              <div className="proj-modal-meta">
                <span className="proj-category">{activeDetail.category}</span>
                <span className="proj-badge">{activeDetail.badge}</span>
                <span className="proj-modal-role">{activeDetail.role}</span>
              </div>

              <div className="proj-modal-nav">
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={() => stepModalProject(-1)}
                  aria-label="Previous project"
                  title="Previous project (←)"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="modal-counter">
                  {String(detailIdx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={() => stepModalProject(1)}
                  aria-label="Next project"
                  title="Next project (→)"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="modal-icon-btn close"
                  onClick={() => setDetailIdx(null)}
                  aria-label="Close project details"
                  title="Close (Esc)"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Title + Summary */}
            <div className="proj-modal-hero">
              <h3 id="proj-modal-title" className="proj-modal-title">
                {activeDetail.title}
              </h3>
              <p className="proj-modal-lead">{activeDetail.description}</p>
            </div>

            {/* 3 Symmetrical Key Metric Tiles */}
            <div className="proj-modal-metrics">
              {activeDetail.metrics.map((m) => (
                <div key={m.label} className="modal-metric-box">
                  <span className={`modal-metric-val ${m.tone}`}>{m.value}</span>
                  <span className="modal-metric-label">{m.label}</span>
                </div>
              ))}
            </div>

            {/* Clean Two-Column Engineering Breakdown */}
            <div className="proj-modal-grid">
              <div className="proj-modal-left">
                <div className="modal-block">
                  <span className="modal-kicker">Why I Built It</span>
                  <p className="modal-body-text">{activeDetail.problem}</p>
                </div>

                <div className="modal-block">
                  <span className="modal-kicker">Under the Hood</span>
                  <ol className="modal-steps">
                    {activeDetail.architecture.map((step, i) => (
                      <li key={step}>
                        <span className="step-idx">0{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="proj-modal-right">
                <div className="modal-block">
                  <span className="modal-kicker">Interactive Preview</span>
                  {renderMiniSimulator(activeDetail)}
                </div>

                <div className="modal-block">
                  <span className="modal-kicker">Key Highlights</span>
                  <ul className="modal-highlights">
                    {activeDetail.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} className="hl-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-block">
                  <span className="modal-kicker">Full Stack</span>
                  <ul className="proj-stack modal-stack">
                    {activeDetail.techStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="proj-modal-footer">
              <span className="modal-kbd-hint">Use ← → to browse projects · Esc to close</span>
              <div className="modal-footer-btns">
                <a
                  href={activeDetail.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-btn outline modal-action"
                >
                  <FaGithub size={15} /> View Source Code
                </a>
                {activeDetail.demo && (
                  <a
                    href={activeDetail.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn solid modal-action"
                  >
                    <Play size={14} /> Launch Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});

Projects.displayName = 'Projects';

export default Projects;
