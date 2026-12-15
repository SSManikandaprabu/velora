import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { useStore } from '../context/StoreContext';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

export const Gifting: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ribbonPathRef = useRef<SVGPathElement>(null);
  const boxLeftRef = useRef<HTMLDivElement>(null);
  const boxRightRef = useRef<HTMLDivElement>(null);
  const { openShopWithCategory } = useStore();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const path = ribbonPathRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'center center',
            scrub: 0.9,
          },
        });
      }

      gsap.fromTo(
        boxLeftRef.current,
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' },
        }
      );

      gsap.fromTo(
        boxRightRef.current,
        { y: 75, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="gifting" ref={sectionRef} className="gifting-section">
      {/* Ribbon-inspired SVG line */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '12%',
          left: 0,
          width: '100%',
          height: 'auto',
          pointerEvents: 'none',
          opacity: 0.38,
        }}
      >
        <path
          ref={ribbonPathRef}
          d="M-40 240 C 260 60, 560 320, 860 120 C 1080 -20, 1280 180, 1480 80"
          stroke="#C9A46A"
          strokeWidth="1.4"
        />
      </svg>

      <div className="velora-container gifting-grid" style={{ position: 'relative', zIndex: 2 }}>
        <div>
          <span className="eyebrow">LUXURY GIFTING</span>
          <h2 className="headline-lg" style={{ marginTop: '1rem' }}>
            MAKE EVERY MOMENT SPECIAL.
          </h2>
          <p className="body-muted" style={{ marginTop: '1.5rem', maxWidth: '460px' }}>
            Matte-black presentation coffrets finished with champagne gold satin ribbons,
            calligraphed gift cards, and bespoke assortments curated for milestone
            celebrations and private gifting.
          </p>

          <div
            style={{
              marginTop: '2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '1.25rem',
              paddingBlock: '1.5rem',
              borderTop: '1px solid var(--border-gold-subtle)',
              borderBottom: '1px solid var(--border-gold-subtle)',
              maxWidth: '460px',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  color: 'var(--gold-champagne)',
                  textTransform: 'uppercase',
                }}
              >
                Presentation
              </span>
              <p style={{ fontSize: '0.92rem', color: 'var(--warm-ivory)', marginTop: '0.3rem' }}>
                Velvet-lined noir boxes & gold wax seal
              </p>
            </div>
            <div>
              <span
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  color: 'var(--gold-champagne)',
                  textTransform: 'uppercase',
                }}
              >
                Personalization
              </span>
              <p style={{ fontSize: '0.92rem', color: 'var(--warm-ivory)', marginTop: '0.3rem' }}>
                Hand-embossed monogram & note card
              </p>
            </div>
          </div>

          <div style={{ marginTop: '2.25rem' }}>
            <MagneticButton onClick={() => openShopWithCategory('Gifting')}>
              Explore Gift Collection <ArrowRight size={15} />
            </MagneticButton>
          </div>
        </div>

        <div className="gifting-visuals">
          <div
            ref={boxLeftRef}
            className="gifting-img-card"
            style={{ aspectRatio: '4 / 5' }}
          >
            <img
              src="/images/gifting-box.jpg"
              alt="VELORA matte black gift box with champagne gold ribbon"
              loading="lazy"
            />
          </div>
          <div
            ref={boxRightRef}
            className="gifting-img-card"
            style={{ aspectRatio: '3 / 4', marginBottom: '2.25rem' }}
          >
            <img
              src="/images/gifting-assortment.jpg"
              alt="Open luxury chocolate assortment box"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
