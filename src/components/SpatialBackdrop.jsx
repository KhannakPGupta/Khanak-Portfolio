import { useEffect, useRef } from 'react';

const SpatialBackdrop = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      pointer.tx = (e.clientX / Math.max(width, 1)) * 2 - 1;
      pointer.ty = (e.clientY / Math.max(height, 1)) * 2 - 1;
    };

    const motes = Array.from({ length: 42 }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.35 + Math.random() * 0.9,
      r: 1 + Math.random() * 1.6,
      emerald: idx % 3 !== 0,
      drift: (Math.random() - 0.5) * 0.00018,
    }));

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    let t = 0;

    const drawFrame = () => {
      t += reduceMotion ? 0 : 0.0038;
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      const scrollRatio = Math.min(1, window.scrollY / Math.max(document.body.scrollHeight - height, 1));
      ctx.clearRect(0, 0, width, height);

      // Soft directional obsidian studio lighting
      const lightX = width * (0.72 + pointer.x * 0.09);
      const lightY = height * (0.24 + pointer.y * 0.07 - scrollRatio * 0.08);
      const radial1 = ctx.createRadialGradient(lightX, lightY, 12, lightX, lightY, Math.max(width, height) * 0.55);
      radial1.addColorStop(0, 'rgba(16, 185, 129, 0.12)');
      radial1.addColorStop(0.45, 'rgba(16, 185, 129, 0.035)');
      radial1.addColorStop(1, 'rgba(8, 11, 10, 0)');
      ctx.fillStyle = radial1;
      ctx.fillRect(0, 0, width, height);

      const copperX = width * (0.18 - pointer.x * 0.06);
      const copperY = height * (0.76 - pointer.y * 0.05);
      const radial2 = ctx.createRadialGradient(copperX, copperY, 10, copperX, copperY, Math.max(width, height) * 0.45);
      radial2.addColorStop(0, 'rgba(217, 119, 54, 0.075)');
      radial2.addColorStop(1, 'rgba(8, 11, 10, 0)');
      ctx.fillStyle = radial2;
      ctx.fillRect(0, 0, width, height);

      // Receding 3D Perspective Architectural Floor Grid
      const horizonY = height * (0.48 - scrollRatio * 0.08 + pointer.y * 0.025);
      const vanishX = width * 0.5 + pointer.x * 55;

      ctx.lineWidth = 1;
      const numRays = 16;
      for (let i = -numRays / 2; i <= numRays / 2; i++) {
        const edgeAlpha = 1 - Math.abs(i) / (numRays / 2 + 2);
        ctx.strokeStyle = `rgba(16, 185, 129, ${(0.075 * edgeAlpha).toFixed(4)})`;
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 32, horizonY);
        ctx.lineTo(vanishX + i * 265, height + 20);
        ctx.stroke();
      }

      const depthLines = 11;
      for (let j = 0; j < depthLines; j++) {
        const prog = ((j / depthLines) + t * 0.24) % 1;
        const y = horizonY + Math.pow(prog, 2.2) * (height - horizonY + 24);
        ctx.strokeStyle = `rgba(16, 185, 129, ${(prog * 0.095).toFixed(4)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Subtle floating Z-depth ambient dust motes
      motes.forEach((m) => {
        if (!reduceMotion) {
          m.y = (m.y - 0.00007 * m.z + 1) % 1;
          m.x = (m.x + m.drift * 0.5 + 1) % 1;
        }
        const px = m.x * width + pointer.x * 22 * m.z;
        const py = m.y * height + pointer.y * 16 * m.z;
        const alpha = 0.16 + m.z * 0.26;
        ctx.fillStyle = m.emerald
          ? `rgba(16, 185, 129, ${alpha.toFixed(2)})`
          : `rgba(217, 119, 54, ${(alpha * 0.85).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r * m.z, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="spatial-backdrop-canvas" aria-hidden="true" />;
};

export default SpatialBackdrop;
