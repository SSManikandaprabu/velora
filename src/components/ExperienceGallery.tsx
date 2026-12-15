import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import { EXPERIENCE_GALLERY } from '../data/veloraData';
import { useStore } from '../context/StoreContext';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const { setActiveExperience } = useStore();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="experience-section">
      <div className="velora-container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '2rem',
          }}
        >
          <div>
            <span className="eyebrow">THE VELORA EXPERIENCE</span>
            <h2 className="headline-lg" style={{ marginTop: '0.9rem' }}>
              A TASTE LIKE NO OTHER.
            </h2>
          </div>
          <p className="body-muted" style={{ maxWidth: '420px' }}>
            From molten tasting plates to velvet hot chocolate, every ritual is composed
            for unhurried connoisseurs. Click any frame to explore.
          </p>
        </div>

        <div className="experience-grid">
          {EXPERIENCE_GALLERY.map((item, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <article
                key={item.id}
                ref={(el) => {
                  if (el) cardsRef.current[idx] = el;
                }}
                className={`exp-card ${isWide ? 'exp-card-wide' : 'exp-card-tall'}`}
                onClick={() => setActiveExperience(item)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="exp-card-caption">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          letterSpacing: '0.24em',
                          textTransform: 'uppercase',
                          color: 'var(--gold-champagne)',
                        }}
                      >
                        {item.category}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 'clamp(1.45rem, 2.2vw, 2rem)',
                          fontWeight: 400,
                          color: 'var(--warm-ivory)',
                          marginTop: '0.25rem',
                        }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: '50%',
                        border: '1px solid rgba(201, 164, 106, 0.4)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--gold-soft)',
                      }}
                    >
                      <Maximize2 size={15} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
