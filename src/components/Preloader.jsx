import { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader = () => {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    if (sessionStorage.getItem('kg_intro_seen')) return 'done';
    return 'show';
  });

  useEffect(() => {
    if (phase !== 'show') return undefined;
    sessionStorage.setItem('kg_intro_seen', '1');
    const fadeTimer = setTimeout(() => setPhase('exit'), 980);
    const doneTimer = setTimeout(() => setPhase('done'), 1450);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader-curtain ${phase === 'exit' ? 'exit' : ''}`}
      onClick={() => setPhase('done')}
      aria-hidden="true"
    >
      <div className="preloader-inner">
        <svg className="preloader-sig" viewBox="0 0 260 84" fill="none">
          <path
            className="preloader-stroke"
            d="M22 64 C28 24, 34 14, 38 62 M26 42 C42 28, 56 18, 62 14 M36 40 C50 48, 56 60, 68 62 M88 22 C84 44, 82 58, 92 62 C104 64, 114 50, 116 38 M128 58 C134 38, 144 38, 148 56 C152 44, 164 40, 170 58 M188 24 C178 44, 184 64, 202 60 C216 56, 222 44, 212 40 L236 40"
            stroke="#10B981"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="preloader-caption">KHANAK GUPTA · AI SYSTEMS</div>
      </div>
    </div>
  );
};

export default Preloader;
