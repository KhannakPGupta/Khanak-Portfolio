import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Orbit,
  Play,
  ArrowUpRight,
  X,
  Maximize2,
  CheckCircle2,
  Sparkles,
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
    role: 'Best Project & Best Team Lead · 30+ Builders',
    description:
      'Live XGBoost business-strategy simulator (~200k rows, 8 engineered features) forecasting quarterly decisions through 2035 with glass-box SHAP explainability.',
    problem:
      'Most business simulations rely on opaque hard-coded formulas. I built a live ML strategy engine so players experience real AI adoption trade-offs with transparent SHAP attributions after every decision.',
    metrics: [
      { value: 'R² 0.96', label: 'XGBoost Fit', tone: 'emerald' },
      { value: '~200k', label: 'Training Rows', tone: 'copper' },
      { value: '2025–35', label: 'Forecast Horizon', tone: 'emerald' },
    ],
    architecture: [
      { label: 'Data & Features', text: 'Engineered 8 macroeconomic & capital features across ~200k enterprise quarters.' },
      { label: 'ML + SHAP API', text: 'Served live XGBoost forecasts + per-turn SHAP drivers via async FastAPI.' },
      { label: 'Executive UI', text: 'Built a real-time React + TypeScript console deployed on Vercel.' },
    ],
    highlights: [
      'Won Best Project & Best Team Lead across 30+ builders.',
      'Glass-box SHAP breakdowns explain every quarterly shift.',
      'Sub-second live inference running on production Vercel + FastAPI.',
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
    role: 'End-to-End ML & Economic Risk Modeling',
    description:
      'Simulates geopolitical energy shocks cascading across APAC supply chains, forecasting inflation, GDP, and import-cost risk with XGBoost, K-Means, and SHAP.',
    problem:
      'Energy disruptions ripple unevenly across Asia-Pacific economies. GeoImpact turns oil shock scenarios into fast, explainable country-level inflation and import-cost forecasts.',
    metrics: [
      { value: 'R² 0.97', label: 'Forecast Fit', tone: 'emerald' },
      { value: '2,160', label: 'Shock Scenarios', tone: 'copper' },
      { value: 'APAC', label: 'Supply Scope', tone: 'emerald' },
    ],
    architecture: [
      { label: 'Scenario Matrix', text: 'Modeled 2,160 shock pathways linking energy spikes to CPI & GDP risk.' },
      { label: 'XGBoost + K-Means', text: 'Paired regression forecasts with risk-tier clustering & SHAP plots.' },
      { label: 'Risk Workbench', text: 'Shipped an interactive Streamlit + Plotly simulator for live stress-tests.' },
    ],
    highlights: [
      'Reaches R² 0.97 across inflation and import-cost cascade predictions.',
      'Clusters APAC markets into clear Elevated, High, and Critical tiers.',
      'Interactive Plotly visuals make macro sensitivity readable at a glance.',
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
    role: 'Full-Stack Zero-Waste Multimodal AI',
    description:
      'Zero-waste culinary AI turning one photo of a messy fridge into chef-grade recipes in ~3 seconds using Gemini 2.0 Vision, sub-ms SQLite FTS5, and chemistry swaps.',
    problem:
      'Household food waste spikes when people cannot quickly decide what to cook with leftover ingredients. FridgeMind collapses photo capture to tailored recipes into 3 seconds.',
    metrics: [
      { value: '~3 sec', label: 'Photo → Dish', tone: 'emerald' },
      { value: '< 1 ms', label: 'SQLite FTS5', tone: 'copper' },
      { value: '4-Signal', label: 'Hybrid Ranker', tone: 'emerald' },
    ],
    architecture: [
      { label: 'Gemini 2.0 Vision', text: 'Parses cluttered fridge photos into structured ingredient inventories.' },
      { label: 'Sub-ms FTS5 Search', text: 'Retrieves candidate recipes locally in under 1ms via SQLite FTS5.' },
      { label: 'Chemistry Swaps', text: 'Ranks dishes with a 4-signal ML engine + flavor-safe substitutions.' },
    ],
    highlights: [
      'Prioritizes perishable leftovers to cut everyday kitchen food waste.',
      'Recommends smart culinary chemistry swaps when an ingredient is missing.',
      'Shipped live on Vercel with FastAPI + React 19.',
    ],
    techStack: ['Python', 'FastAPI', 'React 19', 'Gemini 2.0', 'SQLite FTS5', 'Vision', 'Vercel'],
    github: 'https://github.com/KhannakPGupta/FridgeMind',
    demo: 'https://fridgemind-eight.vercel.app/',
  },
  {
    id: 'cardsnap',
    title: 'CardSnap AI',
    category: 'Computer Vision & OCR',
    badge: '~5s · 0.85+ Fuzzy Match',
    role: 'Full-Stack Computer Vision & Automation',
    description:
      'Full-stack business card scanner using OpenCV deskewing, PaddleOCR, heuristic parsing, human-in-the-loop review, and real-time Google Sheets + Excel sync.',
    problem:
      'Manually typing stacks of networking business cards into spreadsheets is tedious and error-prone. CardSnap automates perspective cleanup, contact extraction, and live sheet syncing.',
    metrics: [
      { value: '~5 sec', label: 'Scan → Sheet', tone: 'emerald' },
      { value: '0.85+', label: 'Fuzzy Dedupe', tone: 'copper' },
      { value: 'HITL', label: 'Review + Sync', tone: 'emerald' },
    ],
    architecture: [
      { label: 'OpenCV Deskew', text: 'Corrects tilted camera captures with perspective warp & normalization.' },
      { label: 'PaddleOCR + NLP', text: 'Extracts structured names, roles, emails, and phones heuristically.' },
      { label: 'Live Sheet Sync', text: 'Streams through an inline React review UI to Google Sheets & Excel.' },
    ],
    highlights: [
      'Handles tilted, low-light real-world business card captures reliably.',
      '0.85+ fuzzy deduplication stops duplicate contacts automatically.',
      'Human-in-the-loop verification guarantees clean spreadsheet entries.',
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
    role: 'Hybrid NLP Recommender & Live API',
    description:
      'Hybrid recommendation engine pairing local TF-IDF content-based cosine similarity across 45,000+ movies with live TMDB API genre discovery.',
    problem:
      'Static movie datasets go stale quickly, while API-only browsing misses nuanced plot similarity. Blending local TF-IDF vectors with live TMDB metadata delivers both instant speed and freshness.',
    metrics: [
      { value: '45k+', label: 'Movies Indexed', tone: 'emerald' },
      { value: 'TF-IDF', label: 'Cosine Match', tone: 'copper' },
      { value: 'Hybrid', label: 'Local + TMDB', tone: 'emerald' },
    ],
    architecture: [
      { label: 'TF-IDF Matrix', text: 'Vectorized plot overviews, genres & cast across 45,000+ titles.' },
      { label: 'FastAPI + TMDB', text: 'Paired instant local similarity lookups with live TMDB posters & ratings.' },
      { label: 'Discovery UI', text: 'Deployed as an interactive Streamlit discovery web application.' },
    ],
    highlights: [
      'Instant cosine similarity retrieval across 45,000+ indexed films.',
      'Merges plot-level NLP relevance with live TMDB genre discovery.',
      'Modular separation between FastAPI backend and Streamlit interface.',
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
      'Students waste hours digging through scattered PDFs, portals, and Instagram club posts for everyday campus answers. SRM Insider AI unifies campus knowledge privately on local weights.',
    metrics: [
      { value: 'Local', label: 'Gemma-2B Ollama', tone: 'emerald' },
      { value: 'ChromaDB', label: 'Vector Store', tone: 'copper' },
      { value: '3 Sources', label: 'PDF · Web · Feed', tone: 'emerald' },
    ],
    architecture: [
      { label: 'Multi-Source Ingest', text: 'Scraped & chunked campus PDFs, web pages, and SRM Insider feeds.' },
      { label: 'ChromaDB Index', text: 'Stored dense embeddings for high-precision grounded retrieval.' },
      { label: 'Ollama Gemma-2B', text: 'Served private local LLM answers through a clean Streamlit chat UI.' },
    ],
    highlights: [
      'Runs 100% locally via Ollama — zero API cost or external data exposure.',
      'Grounded RAG context minimizes hallucinations on campus rules & events.',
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
    role: 'Climate-Tech & Supply-Chain Graph Analytics',
    description:
      'Interactive climate-tech dashboard auditing multi-leg supply chains with NetworkX logistics graphs to quantify carbon footprints and flag greenwashing.',
    problem:
      'Brands often market products as "eco-friendly" while obscuring carbon-heavy air freight legs. Green-Wash Verifier models every logistics hop to surface real CO₂e footprints.',
    metrics: [
      { value: 'NetworkX', label: 'Route Graph', tone: 'emerald' },
      { value: 'Multi-Leg', label: 'CO₂e Accounting', tone: 'copper' },
      { value: 'ESG Flag', label: 'Audit Engine', tone: 'emerald' },
    ],
    architecture: [
      { label: 'Graph Modeling', text: 'Built directed multi-leg logistics graphs from origin to retail in NetworkX.' },
      { label: 'Emissions Audit', text: 'Quantified per-leg CO₂e across air, sea, rail, and road freight.' },
      { label: 'ESG Dashboard', text: 'Surfaced greenwashing flags & low-carbon route swaps in Streamlit + Plotly.' },
    ],
    highlights: [
      'Pinpoints hidden high-carbon air-freight legs behind vague eco claims.',
      'Lets auditors compare low-emission sea/rail alternatives interactively.',
      'Bridges my sustainability leadership background with graph analytics.',
    ],
    techStack: ['Python', 'Streamlit', 'Plotly', 'NetworkX', 'ESG Analytics', 'Data Viz'],
    github: 'https://github.com/KhannakPGupta/Green-Wash-Verifier',
    demo: 'https://green-wash-verifier.streamlit.app/',
  },
];

const MOVIE_SEEDS = {
  'Sci-Fi': [
    { name: 'Interstellar', score: 94 },
    { name: 'Arrival', score: 91 },
    { name: 'Ex Machina', score: 89 },
  ],
  Thriller: [
    { name: 'Shutter Island', score: 95 },
    { name: 'Prisoners', score: 92 },
    { name: 'Zodiac', score: 88 },
  ],
  Drama: [
    { name: 'Whiplash', score: 93 },
    { name: 'The Social Network', score: 90 },
    { name: 'Parasite', score: 89 },
  ],
};

const RAG_QUERIES = {
  'Hostel timings': {
    score: 92,
    text: 'ChromaDB hit (0.92): Gate curfew 9:00 PM; digital outpass via SRM portal.',
  },
  'AI/ML club': {
    score: 95,
    text: 'ChromaDB hit (0.95): SRM Insider AI/ML sessions run weekly with shared Kaggle sets.',
  },
};

const Projects = forwardRef((_, ref) => {
  const [viewMode, setViewMode] = useState('3d');
  const [frontIdx, setFrontIdx] = useState(0);
  const [detailIdx, setDetailIdx] = useState(null);
  const [activeArchStep, setActiveArchStep] = useState(0);

  // Interactive micro-simulator states synced between cards & expanded showcase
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
  const gridCardRefs = useRef([]);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const originRectRef = useRef(null);
  const closingRef = useRef(false);
  const angleRef = useRef(0);
  const targetAngleRef = useRef(0);
  const dragState = useRef({ active: false, lastX: 0, totalDrag: 0 });

  const stepAngle = (Math.PI * 2) / PROJECTS.length;

  const spinTo = useCallback(
    (idx) => {
      const n = PROJECTS.length;
      const current = ((-Math.round(targetAngleRef.current / stepAngle) % n) + n) % n;
      let diff = idx - current;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      targetAngleRef.current -= diff * stepAngle;
      setFrontIdx(idx);
    },
    [stepAngle]
  );

  useImperativeHandle(ref, () => ({
    focusProject(idx) {
      if (idx >= 0 && idx < PROJECTS.length) {
        setViewMode('3d');
        spinTo(idx);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
  }));

  const openDetails = (idx, sourceEl) => {
    closingRef.current = false;
    const el =
      sourceEl ||
      (viewMode === '3d' ? cardRefs.current[idx] : gridCardRefs.current[idx]);
    if (el) {
      originRectRef.current = el.getBoundingClientRect();
    }
    setActiveArchStep(0);
    setDetailIdx(idx);
    if (viewMode === '3d' && idx !== frontIdx) {
      spinTo(idx);
    }
  };

  const closeDetails = useCallback(() => {
    if (closingRef.current || detailIdx === null) return;
    closingRef.current = true;

    const panel = panelRef.current;
    const overlay = overlayRef.current;
    const targetCard =
      viewMode === '3d' ? cardRefs.current[detailIdx] : gridCardRefs.current[detailIdx];

    if (panel && targetCard) {
      const fromRect = panel.getBoundingClientRect();
      const toRect = targetCard.getBoundingClientRect();
      const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
      const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
      const sx = Math.max(0.26, toRect.width / fromRect.width);
      const sy = Math.max(0.26, toRect.height / fromRect.height);

      overlay?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 240,
        easing: 'ease-out',
        fill: 'forwards',
      });

      const anim = panel.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
          {
            transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
            opacity: 0.15,
          },
        ],
        {
          duration: 270,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          fill: 'forwards',
        }
      );

      anim.onfinish = () => {
        closingRef.current = false;
        setDetailIdx(null);
      };
      return;
    }

    closingRef.current = false;
    setDetailIdx(null);
  }, [detailIdx, viewMode]);

  const stepModalProject = useCallback(
    (delta) => {
      if (detailIdx === null || closingRef.current) return;
      const nextIdx = (detailIdx + delta + PROJECTS.length) % PROJECTS.length;
      originRectRef.current = null;
      setActiveArchStep(0);
      setDetailIdx(nextIdx);
      if (viewMode === '3d') {
        spinTo(nextIdx);
      }

      if (panelRef.current) {
        panelRef.current.animate(
          [
            { opacity: 0.72, transform: `translate3d(${delta > 0 ? 22 : -22}px, 0, 0) scale(0.99)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          ],
          { duration: 280, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      }
    },
    [detailIdx, viewMode, spinTo]
  );

  // True FLIP Morph: physically expands the clicked card out to fill the viewport
  useLayoutEffect(() => {
    if (detailIdx === null || !panelRef.current) return;
    const src = originRectRef.current;
    if (!src) return;
    originRectRef.current = null;

    const panel = panelRef.current;
    const target = panel.getBoundingClientRect();
    const dx = src.left + src.width / 2 - (target.left + target.width / 2);
    const dy = src.top + src.height / 2 - (target.top + target.height / 2);
    const sx = Math.max(0.28, src.width / target.width);
    const sy = Math.max(0.28, src.height / target.height);

    overlayRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 320,
      easing: 'ease-out',
      fill: 'both',
    });

    panel.animate(
      [
        {
          transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
          opacity: 0.65,
          filter: 'brightness(1.12)',
        },
        {
          transform: 'translate3d(0, 0, 0) scale(1, 1)',
          opacity: 1,
          filter: 'brightness(1)',
        },
      ],
      {
        duration: 460,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'both',
      }
    );
  }, [detailIdx]);

  // Keyboard navigation & scroll lock when expanded card is open
  useEffect(() => {
    if (detailIdx === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDetails();
      else if (e.key === 'ArrowRight') stepModalProject(1);
      else if (e.key === 'ArrowLeft') stepModalProject(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailIdx, closeDetails, stepModalProject]);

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

  // Compact mini-simulator for cards + elevated visual telemetry for expanded view
  const renderMiniSimulator = (project, expanded = false) => {
    const stopProp = (e) => e.stopPropagation();

    if (project.id === 'last-ceo') {
      const prod = (12 + ceoSpend * 0.42).toFixed(1);
      const rev = (4.5 + ceoSpend * 0.23).toFixed(1);
      const yEnd = Math.max(12, 68 - ceoSpend * 0.56);
      const yMid = Math.max(22, 74 - ceoSpend * 0.34);
      const pathD = `M 8 76 C 85 72, 165 ${yMid.toFixed(1)}, 292 ${yEnd.toFixed(1)}`;
      return (
        <div
          className={`mini-sim ${expanded ? 'expanded-lab' : ''}`}
          onPointerDown={stopProp}
          onClick={stopProp}
        >
          {expanded && (
            <div className="lab-visual">
              <div className="lab-visual-top">
                <span>XGBoost 2025 → 2035 Trajectory</span>
                <span className="emerald">SHAP Driver: AI CapEx</span>
              </div>
              <svg viewBox="0 0 300 86" className="lab-spark-svg" aria-hidden="true">
                <defs>
                  <linearGradient id="ceoFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={`${pathD} L 292 84 L 8 84 Z`} fill="url(#ceoFill)" />
                <path d={pathD} fill="none" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="292" cy={yEnd} r="4" fill="#34D399" />
              </svg>
            </div>
          )}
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
      const pct = Math.min(100, Math.round(((oilShock - 75) / 75) * 100));
      return (
        <div
          className={`mini-sim ${expanded ? 'expanded-lab' : ''}`}
          onPointerDown={stopProp}
          onClick={stopProp}
        >
          {expanded && (
            <div className="lab-visual">
              <div className="lab-visual-top">
                <span>APAC Cascade Stress Index</span>
                <span className="copper">{risk}</span>
              </div>
              <div className="lab-meter-track">
                <div className="lab-meter-fill copper" style={{ width: `${Math.max(12, pct)}%` }} />
              </div>
            </div>
          )}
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
        <div
          className={`mini-sim ${expanded ? 'expanded-lab' : ''}`}
          onPointerDown={stopProp}
          onClick={stopProp}
        >
          {expanded && (
            <div className="lab-visual">
              <div className="lab-visual-top">
                <span>4-Signal Hybrid Recipe Ranker</span>
                <span className="emerald">{matchPct}% match</span>
              </div>
              <div className="lab-meter-track">
                <div className="lab-meter-fill emerald" style={{ width: `${matchPct}%` }} />
              </div>
            </div>
          )}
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
        <div
          className={`mini-sim ${expanded ? 'expanded-lab' : ''}`}
          onPointerDown={stopProp}
          onClick={stopProp}
        >
          {expanded && (
            <div className={`lab-ocr-frame ${ocrParsed ? 'scanned' : ''}`}>
              <div className="ocr-beam" aria-hidden="true" />
              <div className="ocr-mock-line strong">A. Rao · ML Engineering Lead</div>
              <div className="ocr-mock-line">a.rao@acme.io · +91 98XXX XXXXX</div>
            </div>
          )}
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
        <div
          className={`mini-sim ${expanded ? 'expanded-lab' : ''}`}
          onPointerDown={stopProp}
          onClick={stopProp}
        >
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
          {expanded ? (
            <div className="lab-bars">
              {picks.map((m) => (
                <div key={m.name} className="lab-bar-row">
                  <span className="lab-bar-name">{m.name}</span>
                  <div className="lab-bar-track">
                    <div className="lab-bar-fill" style={{ width: `${m.score}%` }} />
                  </div>
                  <span className="lab-bar-val">0.{m.score}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="sim-terminal done">
              {picks.map((m) => `${m.name} (0.${m.score})`).join(' · ')}
            </div>
          )}
        </div>
      );
    }

    if (project.id === 'srm-insider-ai') {
      const hit = RAG_QUERIES[ragTopic];
      return (
        <div
          className={`mini-sim ${expanded ? 'expanded-lab' : ''}`}
          onPointerDown={stopProp}
          onClick={stopProp}
        >
          {expanded && (
            <div className="lab-visual">
              <div className="lab-visual-top">
                <span>ChromaDB Vector Similarity</span>
                <span className="emerald">0.{hit.score} cosine</span>
              </div>
              <div className="lab-meter-track">
                <div className="lab-meter-fill emerald" style={{ width: `${hit.score}%` }} />
              </div>
            </div>
          )}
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
          <div className="sim-terminal done">{hit.text}</div>
        </div>
      );
    }

    // Green-Wash Verifier
    const isAir = shipMode === 'air';
    return (
      <div
        className={`mini-sim ${expanded ? 'expanded-lab' : ''}`}
        onPointerDown={stopProp}
        onClick={stopProp}
      >
        {expanded && (
          <div className="lab-visual">
            <div className="lab-visual-top">
              <span>NetworkX Supply-Chain CO₂e</span>
              <span className={isAir ? 'copper' : 'emerald'}>
                {isAir ? '7.8× higher' : '87% reduction'}
              </span>
            </div>
            <div className="lab-meter-track">
              <div
                className={`lab-meter-fill ${isAir ? 'copper' : 'emerald'}`}
                style={{ width: isAir ? '92%' : '14%' }}
              />
            </div>
          </div>
        )}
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
            Drag the 3D ring to explore — click the front card to unfold its full interactive showcase.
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
          className={`projects-spin-stage ${detailIdx !== null ? 'is-dimmed-bg' : ''}`}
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
              onClick={(e) => {
                if (dragState.current.totalDrag > 8) return;
                if (idx !== frontIdx) {
                  spinTo(idx);
                } else {
                  openDetails(idx, e.currentTarget);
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
                    openDetails(idx, cardRefs.current[idx]);
                  }}
                >
                  <Maximize2 size={12} /> Expand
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
            <div
              key={project.id}
              ref={(el) => {
                gridCardRefs.current[idx] = el;
              }}
            >
              <Tilt3D
                maxTilt={5}
                onClick={() => openDetails(idx, gridCardRefs.current[idx])}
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
                      openDetails(idx, gridCardRefs.current[idx]);
                    }}
                  >
                    <Maximize2 size={12} /> Expand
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
            </div>
          ))}
        </div>
      )}

      {/* FULL-SCREEN SPATIAL EXPANDED PROJECT CARD (PORTAL + FLIP MORPH) */}
      {activeDetail &&
        createPortal(
          <div
            ref={overlayRef}
            className="proj-expand-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-expand-title"
            onClick={closeDetails}
          >
            <div className="proj-expand-aura" aria-hidden="true" />

            <div
              ref={panelRef}
              className="proj-expand-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Meta & Morph Switcher Bar */}
              <div className="expand-topbar">
                <div className="expand-meta">
                  <span className="proj-category">{activeDetail.category}</span>
                  <span className="proj-badge">{activeDetail.badge}</span>
                  <span className="expand-role">{activeDetail.role}</span>
                </div>

                <div className="expand-nav">
                  <button
                    type="button"
                    className="expand-icon-btn"
                    onClick={() => stepModalProject(-1)}
                    aria-label="Previous project"
                    title="Previous project (←)"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="expand-counter">
                    {String(detailIdx + 1).padStart(2, '0')} /{' '}
                    {String(PROJECTS.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    className="expand-icon-btn"
                    onClick={() => stepModalProject(1)}
                    aria-label="Next project"
                    title="Next project (→)"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="expand-icon-btn close"
                    onClick={closeDetails}
                    aria-label="Collapse project card"
                    title="Collapse (Esc)"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Hero Title + 3 KPI Capsules Inline (Single-Screen Editorial Density) */}
              <div className="expand-hero-row">
                <div className="expand-hero-copy">
                  <h3 id="proj-expand-title" className="expand-title">
                    {activeDetail.title}
                  </h3>
                  <p className="expand-lead">{activeDetail.description}</p>
                </div>

                <div className="expand-kpi-strip">
                  {activeDetail.metrics.map((m) => (
                    <div key={m.label} className="expand-kpi">
                      <span className={`expand-kpi-val ${m.tone}`}>{m.value}</span>
                      <span className="expand-kpi-label">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Balanced Two-Column Single-Screen Showcase */}
              <div className="expand-body-grid">
                {/* LEFT: Problem + Interactive 3-Step Architecture + Highlights */}
                <div className="expand-col-left">
                  <div className="expand-section">
                    <span className="expand-kicker">Why I Built It</span>
                    <p className="expand-prose">{activeDetail.problem}</p>
                  </div>

                  <div className="expand-section">
                    <span className="expand-kicker">Architecture Flow</span>
                    <div className="expand-arch-grid">
                      {activeDetail.architecture.map((step, i) => (
                        <button
                          key={step.label}
                          type="button"
                          className={`arch-step-card ${activeArchStep === i ? 'active' : ''}`}
                          onMouseEnter={() => setActiveArchStep(i)}
                          onClick={() => setActiveArchStep(i)}
                        >
                          <div className="arch-step-head">
                            <span className="arch-step-num">0{i + 1}</span>
                            <span className="arch-step-label">{step.label}</span>
                          </div>
                          <p className="arch-step-text">{step.text}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="expand-section">
                    <span className="expand-kicker">Key Impact</span>
                    <ul className="expand-highlights">
                      {activeDetail.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={14} className="hl-icon" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* RIGHT: Elevated Live Interactive Lab + Full Tech Stack + Actions */}
                <div className="expand-col-right">
                  <div className="expand-section">
                    <div className="expand-lab-header">
                      <span className="expand-kicker">
                        <Sparkles size={12} /> Interactive Live Lab
                      </span>
                      <span className="expand-live-pill">Try it live</span>
                    </div>
                    {renderMiniSimulator(activeDetail, true)}
                  </div>

                  <div className="expand-section">
                    <span className="expand-kicker">Complete Tech Stack</span>
                    <ul className="proj-stack expand-stack">
                      {activeDetail.techStack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="expand-actions-bar">
                    <a
                      href={activeDetail.github}
                      target="_blank"
                      rel="noreferrer"
                      className="expand-cta outline"
                    >
                      <FaGithub size={15} /> View Source Code
                    </a>
                    {activeDetail.demo && (
                      <a
                        href={activeDetail.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="expand-cta primary"
                      >
                        <Play size={14} /> Launch Live Demo
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
});

Projects.displayName = 'Projects';

export default Projects;
