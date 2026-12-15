import { useState } from 'react';
import {
  ShieldCheck,
  Cpu,
  WifiOff,
  Activity,
  HeartPulse,
  Wind,
  ArrowUpRight,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Tilt3D from './Tilt3D';
import './Research.css';

const PILLARS = [
  {
    icon: <HeartPulse size={18} />,
    title: 'Multi-Modal Sensor Fusion',
    desc: 'Combines wearable heart rate, electrodermal skin conductance, skin temperature, and motion signals with hyperlocal AQI.',
  },
  {
    icon: <ShieldCheck size={18} />,
    title: 'Federated Privacy Layer',
    desc: 'Trains personalized models collaboratively via Federated Learning—zero raw physiological data ever leaves the user’s device.',
  },
  {
    icon: <Cpu size={18} />,
    title: 'TinyML On-Device Inference',
    desc: 'Quantized PyTorch edge architecture designed for sub-second inference directly on low-power consumer wearables and phones.',
  },
  {
    icon: <WifiOff size={18} />,
    title: 'Disaster-Resilient Offline AI',
    desc: 'Continuous early-warning health monitoring built for Indian heat waves, urban floods, and extreme pollution spikes.',
  },
];

const Research = () => {
  const [aqi, setAqi] = useState(265);
  const [heartRate, setHeartRate] = useState(104);
  const [offlineMode, setOfflineMode] = useState(true);

  const strainScore = Math.min(
    99,
    Math.round((aqi / 420) * 52 + ((heartRate - 55) / 95) * 48)
  );

  const status =
    strainScore >= 72
      ? { label: 'EARLY WARNING · HIGH STRAIN', tone: 'copper', advice: 'Move indoors, hydrate immediately, and reduce physical exertion.' }
      : strainScore >= 46
      ? { label: 'ELEVATED STRAIN WATCH', tone: 'emerald', advice: 'Monitor heart-rate recovery and limit outdoor exposure.' }
      : { label: 'BASELINE · NOMINAL', tone: 'emerald', advice: 'Physiological and environmental signals within safe thresholds.' };

  return (
    <section id="research" className="section research-section">
      <div className="section-header reveal-on-scroll">
        <div>
          <span className="section-kicker">04 / Undergraduate Research (UROP)</span>
          <h2 className="section-heading">Research</h2>
        </div>
        <p className="section-subtitle">
          Privacy-preserving on-device intelligence and Federated Learning for community health resilience.
        </p>
      </div>

      <div className="research-grid">
        {/* LEFT: RESEARCH PAPER / ABSTRACT SLAB */}
        <Tilt3D maxTilt={4} className="slab research-main-slab reveal-on-scroll">
          <div className="research-meta-row">
            <span className="research-badge">ONGOING UROP · SEP 2026 – PRESENT</span>
            <span className="research-dept">Dept. of Computational Intelligence, SRMIST</span>
          </div>

          <h3 className="research-title">
            Secure AI-Powered Personal Health Companion
          </h3>

          <p className="research-advisor">
            Advised by <strong>Dr. Vinston Raja R.</strong> · SRM Institute of Science and Technology
          </p>

          <p className="research-abstract">
            Designing a lightweight, privacy-preserving on-device AI and Federated Learning system
            that detects physical stress and physiological strain from smartwatch biosignals
            (heart rate, skin conductance, temperature, and motion) fused with local Air Quality
            Index (AQI) to trigger proactive early health warnings—even under zero or limited
            connectivity during Indian heat waves, floods, and hazardous pollution events.
          </p>

          <div className="research-pillars">
            {PILLARS.map((p) => (
              <div key={p.title} className="research-pillar-card">
                <div className="pillar-icon">{p.icon}</div>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="research-footer">
            <div className="research-tags">
              <span>PyTorch</span>
              <span>Federated Learning</span>
              <span>TinyML</span>
              <span>Sensor Fusion</span>
              <span>Edge AI</span>
            </div>
            <a
              href="https://github.com/KhannakPGupta/Personal-Health-Companion-UROP"
              target="_blank"
              rel="noreferrer"
              className="btn btn-emerald research-repo-btn"
            >
              <FaGithub size={16} /> View Research Repo <ArrowUpRight size={15} />
            </a>
          </div>
        </Tilt3D>

        {/* RIGHT: LIVE INTERACTIVE EDGE-AI TELEMETRY SIMULATOR */}
        <Tilt3D maxTilt={5} className="slab research-sim-slab reveal-on-scroll">
          <div className="sim-head">
            <div className="sim-title-wrap">
              <Activity size={17} className="sim-pulse-icon" />
              <div>
                <div className="mono-label sim-eyebrow">Interactive Edge Telemetry</div>
                <h4>On-Device Fusion Simulator</h4>
              </div>
            </div>
            <button
              type="button"
              className={`offline-toggle ${offlineMode ? 'on' : ''}`}
              onClick={() => setOfflineMode((prev) => !prev)}
            >
              <WifiOff size={13} />
              <span>{offlineMode ? 'Offline Edge: ON' : 'Cloud Sync: OFF'}</span>
            </button>
          </div>

          {/* Animated ECG Signal Strip */}
          <div className="ecg-box">
            <div className="ecg-meta">
              <span>LIVE BIOSIGNAL · {heartRate} BPM</span>
              <span className="emerald">0 KB SENT TO CLOUD</span>
            </div>
            <svg viewBox="0 0 320 64" className="ecg-svg" fill="none">
              <path
                className="ecg-wave"
                d="M0 34 L46 34 L58 34 L68 12 L78 54 L88 22 L98 34 L160 34 L172 34 L182 10 L192 56 L202 20 L212 34 L274 34 L286 14 L296 52 L306 24 L320 34"
                stroke="#10B981"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Interactive Sliders */}
          <div className="research-sliders">
            <div className="r-slider-group">
              <div className="r-slider-label">
                <span>
                  <Wind size={14} /> Local AQI Exposure
                </span>
                <strong className="copper">{aqi} AQI</strong>
              </div>
              <input
                type="range"
                min="40"
                max="420"
                value={aqi}
                onChange={(e) => setAqi(Number(e.target.value))}
                className="obsidian-slider copper"
                aria-label="Adjust local AQI"
              />
            </div>

            <div className="r-slider-group">
              <div className="r-slider-label">
                <span>
                  <HeartPulse size={14} /> Wearable Heart Rate
                </span>
                <strong className="emerald">{heartRate} bpm</strong>
              </div>
              <input
                type="range"
                min="62"
                max="145"
                value={heartRate}
                onChange={(e) => setHeartRate(Number(e.target.value))}
                className="obsidian-slider"
                aria-label="Adjust wearable heart rate"
              />
            </div>
          </div>

          {/* Computed On-Device Output */}
          <div className={`strain-readout ${status.tone}`}>
            <div className="strain-top">
              <span className="mono-label">Composite Strain Index</span>
              <span className="strain-score">{strainScore}/100</span>
            </div>
            <div className="strain-status">{status.label}</div>
            <p className="strain-advice">{status.advice}</p>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
};

export default Research;
