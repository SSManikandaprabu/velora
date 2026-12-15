import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CRAFTSMANSHIP_SCENES } from '../data/veloraData';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

export const CraftsmanshipStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', () => {
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: 'top top',
        end: '+=2400',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            CRAFTSMANSHIP_SCENES.length - 1,
            Math.floor(self.progress * CRAFTSMANSHIP_SCENES.length)
          );
          setActiveScene(idx);
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="craftsmanship" ref={sectionRef} className="craft-section">
      <div ref={pinRef} className="velora-container craft-pin-container">
        <div>
          <span className="eyebrow">THE ART OF CRAFTSMANSHIP</span>
          <h2 className="headline-lg" style={{ marginTop: '1rem', marginBottom: '2.25rem' }}>
            PERFECTION IS NEVER AN ACCIDENT.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {CRAFTSMANSHIP_SCENES.map((scene, idx) => {
              const isActive = activeScene === idx;
              return (
                <div
                  key={scene.id}
                  className={`craft-scene-step ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveScene(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveScene(idx);
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.68rem',
                      letterSpacing: '0.24em',
                      color: 'var(--gold-champagne)',
                      marginBottom: '0.3rem',
                    }}
                  >
                    <span>{scene.number}</span>
                    <span>{scene.subtitle}</span>
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.5rem',
                      fontWeight: 400,
                      color: 'var(--warm-ivory)',
                    }}
                  >
                    {scene.title}
                  </h3>
                  {isActive && (
                    <p
                      className="body-muted"
                      style={{ marginTop: '0.45rem', fontSize: '0.92rem' }}
                    >
                      {scene.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="craft-visual-stage">
          {CRAFTSMANSHIP_SCENES.map((scene, idx) => {
            const isVisible = idx <= activeScene;
            const isCurrent = idx === activeScene;
            return (
              <img
                key={scene.id}
                src={scene.image}
                alt={scene.title}
                className="craft-scene-img"
                loading="lazy"
                style={{
                  zIndex: idx + 1,
                  clipPath: isVisible
                    ? 'inset(0% 0% 0% 0%)'
                    : 'inset(100% 0% 0% 0%)',
                  transform: isCurrent ? 'scale(1)' : 'scale(1.06)',
                  opacity: isVisible ? 1 : 0,
                  transition:
                    'clip-path 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
