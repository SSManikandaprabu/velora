import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import './Sections.css';

interface FinalCinematicProps {
  onDiscover: () => void;
}

export const FinalCinematic: React.FC<FinalCinematicProps> = ({ onDiscover }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let t = 0;

    const particles = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.2,
      vy: 0.0003 + Math.random() * 0.0007,
      alpha: 0.25 + Math.random() * 0.55,
    }));

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      t += prefersReduced ? 0 : 0.012;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Liquid chocolate stream across almost-black background
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const centerY = height * (0.52 + i * 0.04);
        ctx.moveTo(0, centerY);
        for (let x = 0; x <= width; x += 20) {
          const y =
            centerY +
            Math.sin(x * 0.003 + t + i * 1.1) * 42 +
            Math.cos(x * 0.006 - t * 0.7) * 18;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, centerY - 60, 0, height);
        g.addColorStop(0, i === 0 ? 'rgba(50, 24, 15, 0.42)' : 'rgba(36, 19, 13, 0.35)');
        g.addColorStop(0.3, 'rgba(201, 164, 106, 0.08)');
        g.addColorStop(1, 'rgba(9, 5, 3, 0.96)');
        ctx.fillStyle = g;
        ctx.fill();
      }

      // Floating gold particles
      particles.forEach((p) => {
        if (!prefersReduced) {
          p.y -= p.vy;
          if (p.y < 0) p.y = 1;
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(228, 201, 154, ${p.alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="final-section">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />

      <div className="velora-container" style={{ position: 'relative', zIndex: 2 }}>
        <span className="eyebrow">THE VELORA PROMISE</span>
        <h2 className="headline-xl" style={{ marginTop: '1.25rem' }}>
          INDULGENCE
          <br />
          REDEFINED.
        </h2>
        <p
          className="body-muted"
          style={{ marginTop: '1.4rem', marginBottom: '2.5rem', fontSize: '1.08rem' }}
        >
          Some experiences stay with you forever.
        </p>

        <MagneticButton onClick={onDiscover}>
          Discover Velora <ArrowRight size={15} />
        </MagneticButton>
      </div>
    </section>
  );
};
