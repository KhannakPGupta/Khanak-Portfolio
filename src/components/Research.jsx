import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ShieldCheck,
  Cpu,
  WifiOff,
  Activity,
  HeartPulse,
  Wind,
  ArrowUpRight,
  Maximize2,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Research.css';

const RESEARCH_PILLARS = [
  {
    num: '01',
    icon: <HeartPulse size={16} />,
    title: 'Multi-Modal Sensor Fusion',
    desc: 'Fuses wearable heart rate, electrodermal skin conductance, skin temperature, and motion signals with hyperlocal AQI.',
  },
  {
    num: '02',
    icon: <ShieldCheck size={16} />,
    title: 'Federated Privacy Layer',
    desc: 'Trains personalized models collaboratively via Federated Learning — zero raw physiological data ever leaves the device.',
  },
  {
    num: '03',
    icon: <Cpu size={16} />,
    title: 'TinyML On-Device Inference',
    desc: 'Quantized PyTorch edge architecture designed for sub-second inference directly on low-power wearables and phones.',
  },
  {
    num: '04',
    icon: <WifiOff size={16} />,
    title: 'Disaster-Resilient Offline AI',
    desc: 'Continuous early-warning health monitoring built for Indian heat waves, urban floods, and hazardous pollution spikes.',
  },
];

const RESEARCH_TAGS = [
  'PyTorch',
  'Federated Learning',
  'TinyML',
  'Sensor Fusion',
  'Edge AI',
];

const REPO_URL =
  'https://github.com/KhannakPGupta/Personal-Health-Companion-UROP';

// ---------- PROCEDURAL ANATOMICAL 3D HUMAN HEART POINT CLOUD ----------
function evalCubic(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
    uuu * p0[2] + 3 * uu * t * p1[2] + 3 * u * tt * p2[2] + ttt * p3[2],
  ];
}

function normalize3(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function addTubePoints(out, p0, p1, p2, p3, rStart, rEnd, rings, segs, part) {
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const c = evalCubic(p0, p1, p2, p3, t);
    const cNext = evalCubic(p0, p1, p2, p3, Math.min(1, t + 0.02));
    const cPrev = evalCubic(p0, p1, p2, p3, Math.max(0, t - 0.02));
    const tangent = normalize3([
      cNext[0] - cPrev[0],
      cNext[1] - cPrev[1],
      cNext[2] - cPrev[2],
    ]);
    const ref = Math.abs(tangent[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const normal = normalize3(cross3(tangent, ref));
    const binormal = normalize3(cross3(tangent, normal));
    const rad = rStart + (rEnd - rStart) * t;
    const isLip = i === 0 || i === rings;

    for (let j = 0; j < segs; j++) {
      const ang = (j / segs) * Math.PI * 2 + (i % 2) * (Math.PI / segs);
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const x = c[0] + (normal[0] * ca + binormal[0] * sa) * rad;
      const y = c[1] + (normal[1] * ca + binormal[1] * sa) * rad;
      const z = c[2] + (normal[2] * ca + binormal[2] * sa) * rad;
      out.push({ x, y, z, part, highlight: isLip });
    }
  }
}

function addEllipsoidPoints(out, cx, cy, cz, rx, ry, rz, rings, segs, part) {
  for (let i = 1; i < rings; i++) {
    const phi = (i / rings) * Math.PI;
    const sp = Math.sin(phi);
    const cp = Math.cos(phi);
    const count = Math.max(10, Math.round(segs * sp));
    for (let j = 0; j < count; j++) {
      const th = (j / count) * Math.PI * 2 + (i % 2) * 0.14;
      const x = cx + Math.cos(th) * sp * rx;
      const y = cy + cp * ry;
      const z = cz + Math.sin(th) * sp * rz;
      out.push({ x, y, z, part, highlight: false });
    }
  }
}

function buildAnatomicalHeartCloud() {
  const pts = [];

  // 1. Muscular Ventricular Cone (Left & Right Ventricles tapering to tilted left apex)
  const vRings = 34;
  for (let i = 0; i <= vRings; i++) {
    const t = i / vRings; // 0 = base, 1 = apex
    // Gentle organic centerline curving toward lower-right apex
    const cx = -6 + t * 28 + Math.sin(t * Math.PI) * 5;
    const cy = -18 + t * 112;
    const cz = 2 + Math.sin(t * Math.PI * 0.85) * 8;

    // Asymmetric pear-like ventricular radius profile
    const env = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.94);
    const baseR = 54 * env + (1 - t) * 7;
    const segs = Math.max(14, Math.round(baseR * 0.68));

    for (let j = 0; j < segs; j++) {
      const th = (j / segs) * Math.PI * 2 + (i % 2) * 0.08;
      // Subtle anatomical right-ventricle fullness & anterior interventricular sulcus
      const sulcusAngle = 1.15 - t * 0.35;
      const dSulcus = Math.atan2(Math.sin(th - sulcusAngle), Math.cos(th - sulcusAngle));
      const groove = -5.2 * Math.exp(-(dSulcus * dSulcus) * 8.5) * Math.sin(t * Math.PI);
      const rMod = baseR + groove;
      const rx = rMod * 1.07;
      const rz = rMod * 0.84;

      const x = cx + Math.cos(th) * rx;
      const y = cy + Math.sin(th) * 4 * (1 - t);
      const z = cz + Math.sin(th) * rz;
      const nearCoronary = Math.abs(dSulcus) < 0.11 && t > 0.12 && t < 0.9;
      pts.push({
        x,
        y,
        z,
        part: nearCoronary ? 'coronary' : 'ventricle',
        highlight: nearCoronary,
      });
    }
  }

  // 2. Anterior Descending Coronary Artery + Diagonal Branch (glowing vessel trace)
  addTubePoints(
    pts,
    [-4, -12, 46],
    [2, 18, 49],
    [14, 52, 40],
    [26, 82, 20],
    2.4,
    1.1,
    14,
    6,
    'coronary'
  );
  addTubePoints(
    pts,
    [4, 20, 48],
    [18, 30, 44],
    [32, 44, 34],
    [40, 58, 22],
    1.8,
    0.9,
    9,
    5,
    'coronary'
  );

  // 3. Right Atrium (upper-left rounded chamber) & Left Atrium (upper-right posterior chamber)
  addEllipsoidPoints(pts, -40, -24, 0, 27, 29, 25, 13, 24, 'atrium');
  addEllipsoidPoints(pts, 26, -28, -14, 24, 22, 20, 11, 22, 'atrium');

  // Left Pulmonary Vein stubs entering Left Atrium
  addTubePoints(pts, [42, -32, -16], [52, -34, -18], [60, -35, -18], [66, -36, -18], 6.5, 6.2, 5, 10, 'vessel');
  addTubePoints(pts, [40, -18, -14], [50, -17, -15], [58, -16, -15], [64, -15, -15], 6.2, 5.8, 5, 10, 'vessel');

  // 4. Superior Vena Cava (entering top of Right Atrium)
  addTubePoints(pts, [-42, -98, -8], [-42, -74, -7], [-41, -54, -5], [-40, -34, -2], 14, 15.5, 14, 16, 'vessel');
  // Inferior Vena Cava stub (lower posterior left)
  addTubePoints(pts, [-34, 48, -22], [-35, 62, -24], [-36, 74, -24], [-36, 84, -24], 12.5, 12, 6, 12, 'vessel');

  // 5. Iconic Aortic Arch rising from center, arching up-right, descending behind
  addTubePoints(pts, [-6, -20, 2], [-10, -76, 6], [14, -104, -4], [26, -64, -24], 15.5, 14, 22, 18, 'aorta');
  addTubePoints(pts, [26, -64, -24], [30, -32, -32], [24, 12, -34], [18, 54, -32], 13.8, 12.5, 12, 14, 'aorta');

  // 3 Iconic Superior Arterial Branches sprouting off the Aortic Arch crest
  addTubePoints(pts, [-4, -84, 2], [-8, -98, 2], [-12, -112, 2], [-15, -124, 2], 6.5, 5.8, 8, 10, 'aorta');
  addTubePoints(pts, [6, -90, -3], [6, -104, -4], [6, -116, -4], [6, -128, -5], 5.2, 4.6, 8, 9, 'aorta');
  addTubePoints(pts, [17, -86, -10], [20, -98, -11], [23, -110, -12], [26, -122, -13], 5.4, 4.8, 8, 9, 'aorta');

  // 6. Pulmonary Trunk crossing in front of aortic root & bifurcating left/right
  addTubePoints(pts, [-12, -14, 26], [-8, -36, 26], [-2, -52, 20], [6, -56, 14], 13.5, 12, 12, 16, 'pulmonary');
  addTubePoints(pts, [6, -56, 14], [22, -58, 10], [38, -56, 4], [52, -52, -2], 11.2, 9.2, 10, 13, 'pulmonary');
  addTubePoints(pts, [4, -56, 12], [-10, -58, 2], [-22, -58, -8], [-34, -56, -16], 10.5, 8.8, 9, 12, 'pulmonary');

  return pts;
}

const ANATOMICAL_HEART_POINTS = buildAnatomicalHeartCloud();

const AQI_HALO_PARTICLES = Array.from({ length: 135 }, (_, i) => ({
  angle: (i / 135) * Math.PI * 2,
  radius: 132 + Math.sin(i * 7.1) * 26,
  y: Math.cos(i * 3.3) * 92,
  speed: 0.0018 + (i % 5) * 0.00045,
  size: 1.05 + (i % 3) * 0.5,
}));

const Research = () => {
  const [aqi, setAqi] = useState(265);
  const [heartRate, setHeartRate] = useState(104);
  const [offlineMode, setOfflineMode] = useState(true);
  const [heartPreset, setHeartPreset] = useState('baseline'); // 'baseline' | 'heatwave'
  const [dossierOpen, setDossierOpen] = useState(false);

  const canvasRef = useRef(null);
  const briefRef = useRef(null);
  const overlayRef = useRef(null);
  const sheetRef = useRef(null);
  const closingRef = useRef(false);
  const presetRef = useRef(heartPreset);

  useEffect(() => {
    presetRef.current = heartPreset;
  }, [heartPreset]);

  const strainScore = Math.min(
    99,
    Math.round((aqi / 420) * 52 + ((heartRate - 55) / 95) * 48)
  );

  const status =
    strainScore >= 72
      ? {
          label: 'EARLY WARNING · HIGH STRAIN',
          tone: 'copper',
          advice: 'Move indoors, hydrate immediately, and reduce physical exertion.',
        }
      : strainScore >= 46
      ? {
          label: 'ELEVATED STRAIN WATCH',
          tone: 'emerald',
          advice: 'Monitor heart-rate recovery and limit prolonged outdoor exposure.',
        }
      : {
          label: 'BASELINE · NOMINAL',
          tone: 'emerald',
          advice: 'Physiological and environmental signals within safe thresholds.',
        };

  // Interactive 3D Anatomical Beating Human Heart Point Cloud (IntersectionObserver-gated)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let isVisible = true;
    let rotY = 0.28;
    let rotX = 0.08;
    let targetRotY = 0.28;
    let targetRotX = 0.08;
    let stressBlend = presetRef.current === 'heatwave' ? 1 : 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(280, Math.round(rect.width));
      const h = Math.max(280, Math.round(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      targetRotY += (e.clientX - lastX) * 0.0085;
      targetRotX = Math.max(
        -0.95,
        Math.min(0.95, targetRotX + (e.clientY - lastY) * 0.0075)
      );
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', resize);

    const project = (x, y, z, cx, cy, fov) => {
      const cy1 = Math.cos(rotY);
      const sy1 = Math.sin(rotY);
      const x1 = x * cy1 - z * sy1;
      const z1 = x * sy1 + z * cy1;
      const cx1 = Math.cos(rotX);
      const sx1 = Math.sin(rotX);
      const y2 = y * cx1 - z1 * sx1;
      const z2 = y * sx1 + z1 * cx1;
      const s = fov / (fov + z2 + 125);
      return { x: cx + x1 * s, y: cy + y2 * s, z: z2, s };
    };

    const tick = (now) => {
      if (isVisible) {
        const rect = canvas.getBoundingClientRect();
        const w = rect.width || 460;
        const h = rect.height || 390;
        const cx = w / 2;
        const cy = h / 2 + 10;
        const fov = Math.min(480, Math.max(360, w * 0.96));

        ctx.clearRect(0, 0, w, h);

        const targetStress = presetRef.current === 'heatwave' ? 1 : 0;
        stressBlend += (targetStress - stressBlend) * 0.045;

        if (!dragging) {
          targetRotY += 0.0038;
        }
        rotY += (targetRotY - rotY) * 0.08;
        rotX += (targetRotX - rotX) * 0.08;

        // Realistic two-stage anatomical cardiac cycle (atrial kick -> ventricular systole)
        const bpm = 72 + stressBlend * 40; // 72 -> 112 BPM
        const period = 60 / bpm;
        const elapsed = (now - startTime) / 1000;
        const phase = (elapsed % period) / period;
        const atrialPulse = Math.exp(-Math.pow((phase - 0.1) * 16, 2)) * 0.055;
        const systole =
          Math.exp(-Math.pow((phase - 0.22) * 14, 2)) * 0.08 +
          Math.exp(-Math.pow((phase - 0.38) * 16, 2)) * 0.045;

        // Smoothly interpolate Obsidian Emerald <-> Warm Copper colors
        const rC = Math.round(52 + stressBlend * (217 - 52));
        const gC = Math.round(211 + stressBlend * (119 - 211));
        const bC = Math.round(153 + stressBlend * (54 - 153));
        const primaryRgb = `${rC}, ${gC}, ${bC}`;

        // Soft volumetric glow behind the heart
        const glow = ctx.createRadialGradient(cx, cy, 14, cx, cy, 165);
        glow.addColorStop(0, `rgba(${primaryRgb}, ${(0.16 + systole * 1.4).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(8, 11, 10, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        const drawList = [];

        // 1. Orbiting atmospheric AQI particulate halo
        for (let i = 0; i < AQI_HALO_PARTICLES.length; i++) {
          const hp = AQI_HALO_PARTICLES[i];
          const ang = hp.angle + elapsed * hp.speed * (1 + stressBlend * 1.6) * 60 * 0.016;
          const px = Math.cos(ang) * hp.radius;
          const py = hp.y + Math.sin(elapsed * 0.9 + hp.angle) * 6;
          const pz = Math.sin(ang) * hp.radius;
          const pr = project(px, py, pz, cx, cy, fov);
          const dNorm = Math.max(0, Math.min(1, 1 - (pr.z + 180) / 360));
          drawList.push({
            x: pr.x,
            y: pr.y,
            z: pr.z,
            r: hp.size * pr.s,
            col:
              stressBlend > 0.45
                ? `rgba(217, 119, 54, ${(0.14 + dNorm * 0.5).toFixed(2)})`
                : `rgba(52, 211, 153, ${(0.1 + dNorm * 0.34).toFixed(2)})`,
          });
        }

        // 2. Sculpted Anatomical 3D Human Heart Cloud
        for (let i = 0; i < ANATOMICAL_HEART_POINTS.length; i++) {
          const p = ANATOMICAL_HEART_POINTS[i];
          let sx = 1;
          let sy = 1;
          let sz = 1;

          if (p.part === 'ventricle' || p.part === 'coronary') {
            // Ventricular contraction squeezes radially & pulses along myocardium
            sx = 1 + systole * 0.85;
            sy = 1 + systole * 0.65;
            sz = 1 + systole * 0.9;
          } else if (p.part === 'atrium') {
            sx = 1 + atrialPulse;
            sy = 1 + atrialPulse;
            sz = 1 + atrialPulse;
          } else if (p.part === 'aorta' || p.part === 'pulmonary') {
            // Subtle arterial pressure wave after systole
            const art = systole * 0.45;
            sx = 1 + art;
            sy = 1 + art * 0.5;
            sz = 1 + art;
          }

          const pr = project(p.x * sx, p.y * sy, p.z * sz, cx, cy, fov);
          const depthNorm = Math.max(0, Math.min(1, 1 - (pr.z + 115) / 230));

          let col;
          let r;
          if (p.part === 'coronary') {
            // Glowing coronary vessels along interventricular sulcus
            const bright = (0.45 + depthNorm * 0.55).toFixed(2);
            col =
              stressBlend > 0.5
                ? `rgba(248, 196, 154, ${bright})`
                : `rgba(167, 243, 208, ${bright})`;
            r = 1.95;
          } else if (p.part === 'aorta') {
            // Aortic arch carries warm copper-emerald arterial sheen
            const alpha = (0.2 + depthNorm * 0.78).toFixed(2);
            col =
              p.highlight && depthNorm > 0.5
                ? `rgba(243, 242, 236, ${alpha})`
                : stressBlend > 0.5
                ? `rgba(235, 145, 78, ${alpha})`
                : `rgba(110, 231, 183, ${alpha})`;
            r = p.highlight ? 1.85 : 1.55;
          } else if (p.part === 'pulmonary' || p.part === 'vessel') {
            const alpha = (0.16 + depthNorm * 0.68).toFixed(2);
            col = `rgba(${primaryRgb}, ${alpha})`;
            r = 1.4;
          } else {
            const alpha = (0.13 + depthNorm * 0.8).toFixed(2);
            col =
              depthNorm > 0.8 && systole > 0.035
                ? stressBlend > 0.5
                  ? '#F6B483'
                  : '#6EE7B7'
                : `rgba(${primaryRgb}, ${alpha})`;
            r = p.part === 'ventricle' ? 1.55 : 1.38;
          }

          drawList.push({
            x: pr.x,
            y: pr.y,
            z: pr.z,
            r: Math.max(0.65, r * pr.s),
            col,
          });
        }

        drawList.sort((a, b) => b.z - a.z);
        for (let i = 0; i < drawList.length; i++) {
          const d = drawList[i];
          ctx.fillStyle = d.col;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // FLIP Morph Expansion into Full-Screen Research Dossier
  useLayoutEffect(() => {
    if (!dossierOpen || !sheetRef.current || !briefRef.current) return;
    const src = briefRef.current.getBoundingClientRect();
    const dst = sheetRef.current.getBoundingClientRect();
    const dx = src.left + src.width / 2 - (dst.left + dst.width / 2);
    const dy = src.top + src.height / 2 - (dst.top + dst.height / 2);
    const sx = Math.max(0.28, src.width / dst.width);
    const sy = Math.max(0.28, src.height / dst.height);

    overlayRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 300,
      easing: 'ease-out',
      fill: 'both',
    });

    sheetRef.current.animate(
      [
        {
          transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
          opacity: 0.6,
        },
        {
          transform: 'translate3d(0, 0, 0) scale(1, 1)',
          opacity: 1,
        },
      ],
      {
        duration: 450,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'both',
      }
    );
  }, [dossierOpen]);

  const closeDossier = useCallback(() => {
    if (closingRef.current || !dossierOpen) return;
    closingRef.current = true;

    const sheet = sheetRef.current;
    const target = briefRef.current;
    if (sheet && target) {
      const fromRect = sheet.getBoundingClientRect();
      const toRect = target.getBoundingClientRect();
      const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
      const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
      const sx = Math.max(0.26, toRect.width / fromRect.width);
      const sy = Math.max(0.26, toRect.height / fromRect.height);

      overlayRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 230,
        easing: 'ease-out',
        fill: 'forwards',
      });

      const anim = sheet.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
          {
            transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
            opacity: 0.15,
          },
        ],
        {
          duration: 260,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          fill: 'forwards',
        }
      );

      anim.onfinish = () => {
        closingRef.current = false;
        setDossierOpen(false);
      };
      return;
    }

    closingRef.current = false;
    setDossierOpen(false);
  }, [dossierOpen]);

  useEffect(() => {
    if (!dossierOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') closeDossier();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [dossierOpen, closeDossier]);

  const applyPreset = (mode) => {
    setHeartPreset(mode);
    if (mode === 'heatwave') {
      setHeartRate(112);
      setAqi(310);
    } else {
      setHeartRate(72);
      setAqi(82);
    }
  };

  const isHeatwave = heartPreset === 'heatwave';

  return (
    <section id="research" className="section research-section">
      {/* Editorial Topbar matching About & Tech Stack */}
      <div className="research-topbar reveal-on-scroll">
        <span className="section-kicker research-kicker">04 — Research (UROP)</span>
        <div className="research-rule" aria-hidden="true" />
        <span className="research-topbar-hint">Drag the 3D human heart to orbit 360°</span>
      </div>

      {/* Main Spatial Composition: Floating 3D Anatomical Heart Left + Concise Brief Right */}
      <div className="research-stage-grid reveal-on-scroll">
        {/* LEFT: Interactive 3D Volumetric Beating Human Heart */}
        <div className="heart-stage">
          <div className="heart-canvas-wrap">
            <canvas
              ref={canvasRef}
              className="heart-canvas"
              aria-label="Interactive 3D anatomical beating human heart point cloud"
            />

            <div className={`heart-hud-pill ${isHeatwave ? 'copper' : 'emerald'}`}>
              <span className="hud-dot" aria-hidden="true" />
              <span>
                {isHeatwave
                  ? '112 BPM · AQI 310 (HIGH STRAIN)'
                  : '72 BPM · AQI 82 (BASELINE)'}
              </span>
            </div>

            <span className="heart-orbit-hint">drag to orbit 360°</span>
          </div>

          <div className="heart-preset-bar" role="group" aria-label="Simulate cardiac strain">
            <button
              type="button"
              className={`heart-preset-btn ${!isHeatwave ? 'active-em' : ''}`}
              onClick={() => applyPreset('baseline')}
            >
              Baseline · 72 BPM
            </button>
            <button
              type="button"
              className={`heart-preset-btn ${isHeatwave ? 'active-cu' : ''}`}
              onClick={() => applyPreset('heatwave')}
            >
              Heat Wave · 112 BPM + AQI 310
            </button>
          </div>
        </div>

        {/* RIGHT: Short, High-Impact Editorial Research Brief + Expand Trigger */}
        <div ref={briefRef} className="research-brief">
          <div className="research-brief-main">
            <div className="research-brief-meta">
              <span className="research-badge">ONGOING UROP · SEP 2026</span>
              <span className="research-advisor-inline">
                Advised by <strong>Dr. Vinston Raja R.</strong>
              </span>
            </div>

            <h2 className="research-headline">
              Secure AI-Powered Personal Health Companion
            </h2>

            <p className="research-short-copy">
              On-device Federated Learning &amp; TinyML fusing smartwatch biosignals
              with hyperlocal AQI to trigger early strain alerts during heat waves
              and pollution spikes — with{' '}
              <strong>zero raw health data ever leaving the device</strong>.
            </p>

            <div className="research-kpi-row">
              <div className="research-kpi-box">
                <span className="kpi-val emerald">0 KB</span>
                <span className="kpi-lbl">Cloud Upload</span>
              </div>
              <div className="research-kpi-box">
                <span className="kpi-val copper">TinyML</span>
                <span className="kpi-lbl">Edge PyTorch</span>
              </div>
              <div className="research-kpi-box">
                <span className="kpi-val emerald">Offline</span>
                <span className="kpi-lbl">Disaster Ready</span>
              </div>
            </div>
          </div>

          <div className="research-brief-actions">
            <button
              type="button"
              className="research-expand-btn"
              onClick={() => setDossierOpen(true)}
            >
              <Maximize2 size={14} /> Expand Research &amp; Live Lab
            </button>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="research-repo-outline"
            >
              <FaGithub size={15} /> GitHub Repo <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN FLIP EXPANDED RESEARCH DOSSIER (PORTAL) */}
      {dossierOpen &&
        createPortal(
          <div
            ref={overlayRef}
            className="research-expand-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="research-dossier-title"
            onClick={closeDossier}
          >
            <div className="research-expand-aura" aria-hidden="true" />

            <div
              ref={sheetRef}
              className="research-expand-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="rd-topbar">
                <div className="rd-meta-left">
                  <span className="research-badge">ONGOING UROP · SEP 2026 – PRESENT</span>
                  <span className="rd-dept">Dept. of Computational Intelligence, SRMIST</span>
                </div>
                <button
                  type="button"
                  className="rd-close-btn"
                  onClick={closeDossier}
                  aria-label="Close research dossier"
                >
                  <X size={15} /> Close
                </button>
              </div>

              {/* Hero Row: Title + 3 KPI Capsules */}
              <div className="rd-hero-row">
                <div>
                  <h3 id="research-dossier-title" className="rd-title">
                    Secure AI-Powered Personal Health Companion
                  </h3>
                  <p className="rd-advisor">
                    Advised by <strong>Dr. Vinston Raja R.</strong> · SRM Institute of Science and Technology
                  </p>
                </div>

                <div className="rd-kpi-strip">
                  <div className="rd-kpi">
                    <span className="rd-kpi-val emerald">0 KB</span>
                    <span className="rd-kpi-lbl">Raw Data Shared</span>
                  </div>
                  <div className="rd-kpi">
                    <span className="rd-kpi-val copper">TinyML</span>
                    <span className="rd-kpi-lbl">Sub-Sec Edge</span>
                  </div>
                  <div className="rd-kpi">
                    <span className="rd-kpi-val emerald">Offline</span>
                    <span className="rd-kpi-lbl">Disaster Ready</span>
                  </div>
                </div>
              </div>

              {/* Balanced Two-Column Single-Screen Body */}
              <div className="rd-body-grid">
                {/* LEFT: Full Abstract + 4 Pillars + Tags & Repo */}
                <div className="rd-col-left">
                  <div className="rd-block">
                    <span className="rd-kicker">Research Abstract</span>
                    <p className="rd-abstract">
                      Designing a lightweight, privacy-preserving on-device AI and Federated
                      Learning architecture that detects physical stress and physiological
                      strain from smartwatch biosignals (heart rate, skin conductance,
                      temperature, and motion) fused with local Air Quality Index (AQI) —
                      triggering early health warnings even under zero connectivity during
                      Indian heat waves, urban floods, and extreme pollution spikes.
                    </p>
                  </div>

                  <div className="rd-pillars-grid">
                    {RESEARCH_PILLARS.map((p) => (
                      <div key={p.title} className="rd-pillar-box">
                        <div className="rd-pillar-head">
                          <span className="rd-pillar-icon">{p.icon}</span>
                          <h4>{p.title}</h4>
                        </div>
                        <p>{p.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rd-footer-row">
                    <div className="rd-tags">
                      {RESEARCH_TAGS.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a
                      href={REPO_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="rd-repo-cta"
                    >
                      <FaGithub size={15} /> View Research Repo <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>

                {/* RIGHT: Live On-Device Fusion Telemetry Lab */}
                <div className="rd-sim-panel">
                  <div className="sim-head">
                    <div className="sim-title-wrap">
                      <Activity size={16} className="sim-pulse-icon" />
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
                      <WifiOff size={12} />
                      <span>{offlineMode ? 'Offline Edge: ON' : 'Cloud Sync: OFF'}</span>
                    </button>
                  </div>

                  <div className="ecg-box">
                    <div className="ecg-meta">
                      <span>LIVE BIOSIGNAL · {heartRate} BPM</span>
                      <span className="emerald">0 KB SENT TO CLOUD</span>
                    </div>
                    <svg viewBox="0 0 320 56" className="ecg-svg" fill="none">
                      <path
                        className="ecg-wave"
                        d="M0 30 L46 30 L58 30 L68 10 L78 50 L88 20 L98 30 L160 30 L172 30 L182 8 L192 52 L202 18 L212 30 L274 30 L286 12 L296 48 L306 22 L320 30"
                        stroke={status.tone === 'copper' ? '#D97736' : '#10B981'}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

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

                  <div className={`strain-readout ${status.tone}`}>
                    <div className="strain-top">
                      <span className="mono-label">Composite Strain Index</span>
                      <span className="strain-score">{strainScore}/100</span>
                    </div>
                    <div className="strain-status">{status.label}</div>
                    <p className="strain-advice">{status.advice}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Research;
