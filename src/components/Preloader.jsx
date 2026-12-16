import { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader = () => {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'show';
  });

  useEffect(() => {
    if (phase === 'show') {
      const fadeTimer = setTimeout(() => setPhase('exit'), 4150);
      return () => clearTimeout(fadeTimer);
    }
    if (phase === 'exit') {
      const doneTimer = setTimeout(() => setPhase('done'), 650);
      return () => clearTimeout(doneTimer);
    }
    return undefined;
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader-curtain ${phase === 'exit' ? 'exit' : ''}`}
      onClick={() => setPhase('done')}
      aria-hidden="true"
    >
      <div className="preloader-aura" />

      <div className="preloader-inner">
        <div className="preloader-sig-stage">
          <div className="preloader-sig-frame">
            <img
              src="/signature.png"
              alt="Khannak P Gupta signature"
              className="preloader-sig-img"
              width="418"
              height="273"
              draggable="false"
            />
          </div>
        </div>
        <div className="preloader-caption">MY PORTFOLIO</div>
      </div>
    </div>
  );
};

export default Preloader;
