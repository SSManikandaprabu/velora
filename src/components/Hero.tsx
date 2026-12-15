import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  onNavigate: (targetId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ ready, onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const linesRef = useRef<HTMLSpanElement[]>([]);
  const metaRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        linesRef.current,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.12,
          ease: 'power4.out',
          delay: 0.08,
        }
      );

      gsap.fromTo(
        metaRef.current,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.45 }
      );

      // Background cinematic zoom & 3D scroll rotation
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
          if (bgImgRef.current) {
            bgImgRef.current.style.transform = `scale(${1 + self.progress * 0.14})`;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    mousePos.current = { x: nx, y: ny };
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-section"
      onMouseMove={handleMouseMove}
    >
      {/* Full-bleed luxury studio chocolate backdrop */}
      <div className="hero-photo-backdrop" aria-hidden="true">
        <img
          ref={bgImgRef}
          src="/images/hero-chocolate.jpg"
          alt=""
          className="hero-photo-img"
        />
      </div>
      <div className="hero-photo-vignette" aria-hidden="true" />

      <div className="velora-container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">THE VELORA COLLECTION</span>

          <h1 className="headline-xl hero-title">
            {['INDULGE', 'IN PURE', 'LUXURY.'].map((line, idx) => (
              <span className="reveal-line-wrap" key={line}>
                <span
                  className={`reveal-line ${idx === 2 ? 'hero-title-accent' : ''}`}
                  ref={(el) => {
                    if (el) linesRef.current[idx] = el;
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div ref={metaRef}>
            <p className="body-muted hero-desc">
              More than chocolate. A luxurious sensory experience where exceptional
              cocoa meets extraordinary craftsmanship.
            </p>

            <div className="hero-cta-group">
              <MagneticButton onClick={() => onNavigate('collections')}>
                Explore Collection <ArrowRight size={15} />
              </MagneticButton>
              <MagneticButton
                variant="ghost"
                onClick={() => onNavigate('origin')}
              >
                Our Story
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="hero-canvas-wrap" aria-label="Interactive 3D VELORA dark chocolate bar">
          <HeroCanvas scrollProgress={scrollProgress} mousePos={mousePos} />
        </div>
      </div>

      <div className="hero-scroll-indicator" aria-hidden="true">
        <span className="hero-scroll-line" />
        <span>Scroll to Discover</span>
      </div>

      <div className="hero-corner-note" aria-hidden="true">
        Maison de Chocolat · Indulgence Redefined
      </div>
    </section>
  );
};
