import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BrandLogo } from './BrandLogo';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawLiquid = () => {
      time += 0.018;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Deep espresso liquid chocolate waves
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const baseY = height * (0.48 + layer * 0.08);
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.0035 + time + layer * 1.4) * 34 +
            Math.cos(x * 0.007 - time * 0.8) * 16;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, baseY - 40, 0, height);
        grad.addColorStop(
          0,
          layer === 0
            ? 'rgba(50, 24, 15, 0.35)'
            : layer === 1
            ? 'rgba(36, 19, 13, 0.45)'
            : 'rgba(201, 164, 106, 0.06)'
        );
        grad.addColorStop(1, 'rgba(16, 9, 5, 0.95)');
        ctx.fillStyle = grad;
        ctx.fill();
      }
      animId = requestAnimationFrame(drawLiquid);
    };

    drawLiquid();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete();
      },
    });

    if (prefersReduced) {
      tl.to(containerRef.current, { opacity: 0, duration: 0.35, delay: 0.25 });
    } else {
      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0, y: 18, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          taglineRef.current,
          { opacity: 0, letterSpacing: '0.5em' },
          { opacity: 1, letterSpacing: '0.35em', duration: 0.55, ease: 'power2.out' },
          '-=0.25'
        )
        .to(
          [logoWrapRef.current, taglineRef.current],
          { opacity: 0, y: -14, duration: 0.38, ease: 'power2.in' },
          '+=0.32'
        )
        .to(
          containerRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '-=0.12'
        );
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      tl.kill();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        backgroundColor: '#0A0503',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
      aria-label="Loading VELORA experience"
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />
      <div
        ref={logoWrapRef}
        style={{ position: 'relative', zIndex: 2, opacity: 0 }}
      >
        <BrandLogo size="lg" showSubtitle />
      </div>
      <p
        ref={taglineRef}
        style={{
          position: 'relative',
          zIndex: 2,
          marginTop: '2rem',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.72rem',
          fontWeight: 400,
          letterSpacing: '0.35em',
          color: 'var(--gold-champagne)',
          textTransform: 'uppercase',
          opacity: 0,
        }}
      >
        THE ART OF INDULGENCE.
      </p>
    </div>
  );
};
