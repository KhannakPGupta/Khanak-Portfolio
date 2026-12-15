import { useState } from 'react';
import {
  Code2,
  Cpu,
  Database,
  Server,
  Brain,
  Sparkles,
  ScanLine,
  Layers,
  Activity,
  Network,
  LayoutDashboard,
  LineChart,
  Share2,
  BookOpen,
  Globe,
  Cloud,
  Table,
} from 'lucide-react';
import { FaPython, FaJs, FaReact, FaGitAlt, FaHtml5, FaJava } from 'react-icons/fa';
import Tilt3D from './Tilt3D';
import './Skills.css';

const SKILL_GROUPS = [
  {
    id: 'ml',
    title: 'Machine Learning & AI',
    items: [
      { name: 'XGBoost & Scikit-Learn', icon: <Brain size={19} />, frequency: 'Daily', projects: 'The Last CEO, GeoImpact, Bike Rental' },
      { name: 'LLMs, RAG & GenAI', icon: <Sparkles size={19} />, frequency: 'Daily', projects: 'FridgeMind (Gemini), SRM Insider AI, Yukti-AI' },
      { name: 'Computer Vision & OCR', icon: <ScanLine size={19} />, frequency: 'Frequent', projects: 'CardSnap AI (OpenCV, PaddleOCR), FridgeMind' },
      { name: 'NLP & Recommenders', icon: <Layers size={19} />, frequency: 'Frequent', projects: 'Movie Recommender (TF-IDF), FridgeMind' },
      { name: 'Explainable AI (SHAP)', icon: <Activity size={19} />, frequency: 'Frequent', projects: 'The Last CEO, GeoImpact Risk Engine' },
      { name: 'PyTorch & Federated AI', icon: <Network size={19} />, frequency: 'Frequent', projects: 'Personal Health Companion (UROP)' },
    ],
  },
  {
    id: 'lang',
    title: 'Programming Languages',
    items: [
      { name: 'Python', icon: <FaPython size={19} />, frequency: 'Daily', projects: 'All AI/ML & Backend Projects' },
      { name: 'TypeScript & JavaScript', icon: <FaJs size={19} />, frequency: 'Daily', projects: 'The Last CEO, CardSnap AI, Portfolio' },
      { name: 'C & C++', icon: <Code2 size={19} />, frequency: 'Frequent', projects: '180+ LeetCode Problems, Core CS' },
      { name: 'SQL & SQLite (FTS5)', icon: <Database size={19} />, frequency: 'Frequent', projects: 'FridgeMind, Data Analysis' },
      { name: 'HTML5 & CSS3', icon: <FaHtml5 size={19} />, frequency: 'Frequent', projects: 'Portfolio, CardSnap AI, FridgeMind' },
      { name: 'Java', icon: <FaJava size={19} />, frequency: 'Occasional', projects: 'STEP Tic-Tac-Toe, OOP' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    items: [
      { name: 'FastAPI', icon: <Server size={19} />, frequency: 'Daily', projects: 'The Last CEO, FridgeMind, CardSnap AI' },
      { name: 'React', icon: <FaReact size={19} />, frequency: 'Daily', projects: 'The Last CEO, FridgeMind, CardSnap AI' },
      { name: 'Streamlit', icon: <LayoutDashboard size={19} />, frequency: 'Daily', projects: 'GeoImpact, Green-Wash, Movie Recommender' },
      { name: 'Pandas & NumPy', icon: <Table size={19} />, frequency: 'Daily', projects: 'GeoImpact, The Last CEO, Bike Rental' },
      { name: 'Plotly & Matplotlib', icon: <LineChart size={19} />, frequency: 'Frequent', projects: 'GeoImpact, Green-Wash Verifier' },
      { name: 'NetworkX & ChromaDB', icon: <Share2 size={19} />, frequency: 'Frequent', projects: 'Green-Wash Verifier, SRM Insider AI' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    items: [
      { name: 'Git & GitHub', icon: <FaGitAlt size={19} />, frequency: 'Daily', projects: 'All Open-Source & Team Repositories' },
      { name: 'Jupyter Notebook', icon: <BookOpen size={19} />, frequency: 'Daily', projects: 'GeoImpact, Movie Recommender, Bike Rental' },
      { name: 'REST & External APIs', icon: <Globe size={19} />, frequency: 'Daily', projects: 'Gemini 2.0, TMDB, Google Sheets' },
      { name: 'Vercel & Streamlit Cloud', icon: <Cloud size={19} />, frequency: 'Frequent', projects: 'The Last CEO, CardSnap AI, GeoImpact' },
      { name: 'Ollama & AWS PartyRock', icon: <Cpu size={19} />, frequency: 'Frequent', projects: 'SRM Insider AI (Gemma-2B), Yukti-AI' },
    ],
  },
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeFilter);

  return (
    <section id="skills" className="section skills-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">02 / Technical Arsenal</span>
          <h2 className="section-heading">Tech Stack</h2>
        </div>

        <div className="skill-filter-bar" role="tablist" aria-label="Filter tech stack">
          <button
            type="button"
            className={`skill-filter-pill ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          {SKILL_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              className={`skill-filter-pill ${activeFilter === g.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(g.id)}
            >
              {g.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="skills-groups">
        {visibleGroups.map((group) => (
          <div key={group.id} className="skill-group">
            <h3 className="skill-group-title">{group.title}</h3>
            <div className="skills-grid">
              {group.items.map((skill) => (
                <Tilt3D
                  key={skill.name}
                  maxTilt={6}
                  className="slab skill-capsule"
                >
                  <div className="capsule-icon">{skill.icon}</div>
                  <div className="capsule-body">
                    <div className="capsule-top">
                      <span className="skill-name">{skill.name}</span>
                      <span
                        className={`skill-freq ${
                          skill.frequency === 'Daily' ? 'daily' : 'freq'
                        }`}
                      >
                        {skill.frequency}
                      </span>
                    </div>
                    <span className="skill-proj" title={skill.projects}>
                      {skill.projects}
                    </span>
                  </div>
                </Tilt3D>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
