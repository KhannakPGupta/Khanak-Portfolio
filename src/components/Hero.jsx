import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Download, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import Tilt3D from './Tilt3D';
import './Hero.css';

const RESUME_URL = 'https://drive.google.com/file/d/1FBgLUM_3lZrcZMSfFUjD4E6Lwi_2G94o/view?usp=sharing';

const GREETINGS = [
  { text: "Hi, I'm", code: 'EN', language: 'English' },
  { text: 'नमस्ते, मैं हूँ', code: 'HI', language: 'Hindi' },
  { text: 'Hallo, ich bin', code: 'DE', language: 'German' },
  { text: 'Hola, soy', code: 'ES', language: 'Spanish' },
];

const PORTRAIT_TAGS = [
  { role: 'AI/ML Lead · SRM Insider', sub: 'Promoted Aug ’26' },
  { role: 'UROP Researcher · SRMIST', sub: 'Federated Edge Health AI' },
  { role: 'Corporate Member · SRM Placfv’s', sub: 'Student Placement Cell' },
  { role: 'B.Tech CSE · 9.88 CGPA', sub: 'Class of 2029 · Chennai' },
];

const MARQUEE_ITEMS = [
  'XGBoost & SHAP',
  'PyTorch & Federated AI',
  'Gemini 2.0 Vision',
  'FastAPI & React',
  'OpenCV & PaddleOCR',
  'RAG & ChromaDB',
  'TinyML Edge Health',
  'SQLite FTS5',
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789·';

const Hero = ({ onNotify }) => {
  const [greetIdx, setGreetIdx] = useState(0);
  const [displayGreet, setDisplayGreet] = useState(GREETINGS[0].text);
  const [tagIdx, setTagIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const orbitCanvasRef = useRef(null);

  // Kinetic scramble animation whenever greetIdx changes
  useEffect(() => {
    const target = GREETINGS[greetIdx].text;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let frame = 0;
    const total = 22;
    let rafId = null;

    const step = () => {
      frame += 1;
      const revealed = Math.floor((frame / total) * target.length);
      let next = '';
      for (let i = 0; i < target.length; i += 1) {
        if (i < revealed || target[i] === ' ') {
          next += target[i];
        } else {
          next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      setDisplayGreet(next);
      if (frame < total) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayGreet(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [greetIdx]);

  // Gentle auto-cycle of 4-language greeting
  useEffect(() => {
    const timer = setInterval(() => {
      setGreetIdx((prev) => (prev + 1) % GREETINGS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  // Unboxed 3D Orbital Prism Rings & Constellation Motes behind the portrait
  useEffect(() => {
    const canvas = orbitCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 460;
    let height = 520;
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 460;
      height = canvas.clientHeight || 520;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes = Array.from({ length: 64 }, (_, i) => {
      const r = 1.48 + Math.random() * 0.72;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      return {
        v: [r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)],
        emerald: i % 3 !== 0,
        size: 1.8 + Math.random() * 1.5,
      };
    });

    // Subtle rotating 3D crystal wireframe halo behind the portrait
    const haloVerts = [
      [0, 1.98, 0],
      [0, -1.98, 0],
      [1.98, 0, 0],
      [-1.98, 0, 0],
      [0, 0, 1.98],
      [0, 0, -1.98],
    ];
    const haloEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      pointer.tx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.ty = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    let t = 0;

    const draw = () => {
      t += reduceMotion ? 0 : 0.0052;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const ry = t * 0.62 + pointer.x * 0.42;
      const rx = 0.36 + pointer.y * 0.24;

      const project = (v) => {
        const cyr = Math.cos(ry);
        const syr = Math.sin(ry);
        const cxr = Math.cos(rx);
        const sxr = Math.sin(rx);
        const x1 = v[0] * cyr - v[2] * syr;
        const z1 = v[0] * syr + v[2] * cyr;
        const y2 = v[1] * cxr - z1 * sxr;
        const z2 = v[1] * sxr + z1 * cxr;
        const scale = (Math.min(width, height) * 0.96) / (4.35 - z2);
        return { x: cx + x1 * scale, y: cy - y2 * scale, z: z2 };
      };

      // Ambient emerald radial aura behind the portrait
      const aura = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.min(width, height) * 0.48);
      aura.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
      aura.addColorStop(0.55, 'rgba(217, 119, 54, 0.08)');
      aura.addColorStop(1, 'rgba(8, 11, 10, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Rotating 3D octahedron prism wireframe extending around the portrait
      const projectedHalo = haloVerts.map(project);
      ctx.lineWidth = 1.1;
      haloEdges.forEach(([a, b]) => {
        const pa = projectedHalo[a];
        const pb = projectedHalo[b];
        const depth = ((pa.z + pb.z) / 2 + 2) / 4;
        ctx.strokeStyle = `rgba(16, 185, 129, ${(0.14 + depth * 0.26).toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      // Three sculptural 3D orbital rings visibly framing the portrait
      const rings = [
        { rad: 1.72, tiltX: 0.52, stroke: 'rgba(16, 185, 129, 0.62)', lineWidth: 1.6 },
        { rad: 1.94, tiltX: -0.66, stroke: 'rgba(217, 119, 54, 0.46)', lineWidth: 1.35 },
        { rad: 2.12, tiltX: 0.2, stroke: 'rgba(243, 242, 236, 0.22)', lineWidth: 1.05 },
      ];

      rings.forEach((ring) => {
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.12; a += 0.12) {
          const x = Math.cos(a) * ring.rad;
          const y = Math.sin(a) * ring.rad * Math.sin(ring.tiltX);
          const z = Math.sin(a) * ring.rad * Math.cos(ring.tiltX);
          const pt = project([x, y, z]);
          if (a === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = ring.stroke;
        ctx.lineWidth = ring.lineWidth;
        ctx.stroke();
      });

      motes.forEach((m) => {
        const pt = project(m.v);
        const alpha = Math.max(0.14, Math.min(0.88, (pt.z + 2) / 3.8));
        ctx.fillStyle = m.emerald
          ? `rgba(16, 185, 129, ${alpha.toFixed(2)})`
          : `rgba(217, 119, 54, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, m.size, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('kg2878@srmist.edu.in');
    setCopiedEmail(true);
    onNotify?.('Copied email: kg2878@srmist.edu.in');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const currentGreeting = GREETINGS[greetIdx];
  const visibleGreeting = prefersReduced ? currentGreeting.text : displayGreet;

  return (
    <section id="hero" className="hero-section">
      <div className="hero-inner">
        <div className="hero-grid">
          {/* LEFT COLUMN: Clear 4-Language Greeting Switcher + Sculpted Display Name + Human-Centric Tagline */}
          <div className="hero-left">
            <div className="hero-greeting-bar">
              <div className="greeting-live">
                <span className="lang-text">{visibleGreeting}</span>
                <span className="lang-name-hint">({currentGreeting.language})</span>
              </div>
              <div className="lang-switcher" role="group" aria-label="Choose greeting language">
                {GREETINGS.map((item, idx) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`lang-switch-btn ${idx === greetIdx ? 'active' : ''}`}
                    onClick={() => setGreetIdx(idx)}
                    title={`Greet in ${item.language}`}
                  >
                    {item.code}
                  </button>
                ))}
              </div>
            </div>

            <h1 className="hero-name">Khanak Gupta</h1>

            <p className="hero-tagline">
              Building <span className="tag-emerald">human-centric AI</span> you can{' '}
              <span className="tag-bright">see through</span>,{' '}
              <span className="tag-bright">rely on</span> &amp;{' '}
              <span className="tag-copper">use every day</span>.
            </p>

            <p className="hero-bio">
              Computer Science student at SRMIST building predictive ML systems,
              multimodal &amp; OCR pipelines, and privacy-preserving health AI.
            </p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn btn-primary">
                Explore 3D Projects <ArrowDownRight size={17} />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Resume <Download size={16} />
              </a>
              <button type="button" className="btn btn-outline" onClick={handleCopyEmail}>
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                {copiedEmail ? 'Copied' : 'Email'}
              </button>
            </div>

            <div className="hero-socials-row">
              <a
                href="https://github.com/KhannakPGupta"
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
                aria-label="GitHub"
              >
                <FaGithub size={17} /> <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/khannakpgupta"
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={17} /> <span>LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/u/KhannakPGupta"
                target="_blank"
                rel="noreferrer"
                className="hero-social-pill"
                aria-label="LeetCode"
              >
                <SiLeetcode size={16} /> <span>LeetCode · 180+</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Unobstructed 3D-Tilting Portrait + Architectural Z-Plane Callouts + 3D Orbital Halo */}
          <div className="hero-right">
            <canvas
              ref={orbitCanvasRef}
              className="portrait-orbit-canvas"
              aria-hidden="true"
            />

            <div className="portrait-stage">
              {/* Centered top architectural status tag */}
              <div className="portrait-callout callout-top">
                <span className="callout-dot" />
                <span>CHENNAI · OPEN TO INTERNSHIPS</span>
              </div>

              <Tilt3D
                maxTilt={9}
                glareColor="rgba(16, 185, 129, 0.2)"
                onClick={() => setTagIdx((prev) => (prev + 1) % PORTRAIT_TAGS.length)}
                className="portrait-slab"
              >
                <img
                  src="/profile.jpg"
                  alt="Khanak Gupta"
                  className="portrait-photo"
                />
                <div className="portrait-frame-corners" aria-hidden="true" />
              </Tilt3D>

              {/* Centered toggleable bottom architectural tag */}
              <button
                type="button"
                className="portrait-callout callout-bottom"
                onClick={() => setTagIdx((prev) => (prev + 1) % PORTRAIT_TAGS.length)}
                title="Click to cycle role highlights"
              >
                <span className="callout-bar" aria-hidden="true" />
                <span className="callout-stack">
                  <span className="callout-role">{PORTRAIT_TAGS[tagIdx].role}</span>
                  <span className="callout-sub">{PORTRAIT_TAGS[tagIdx].sub}</span>
                </span>
                <span className="callout-pager">
                  {tagIdx + 1}/{PORTRAIT_TAGS.length}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* KINETIC EDITORIAL TECH MARQUEE */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="hero-marquee-group">
              {MARQUEE_ITEMS.map((item, idx) => (
                <span key={`${dup}-${item}`} className="hero-marquee-item">
                  <span>{item}</span>
                  <span className={idx % 2 === 0 ? 'm-dot-emerald' : 'm-dot-copper'}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
