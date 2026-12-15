import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { useStore } from '../context/StoreContext';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

export const Boutique: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const { showToast } = useStore();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="boutique" ref={sectionRef} className="boutique-section">
      <img
        ref={bgRef}
        src="/images/boutique-interior.jpg"
        alt="VELORA luxury chocolate boutique interior"
        className="boutique-bg-img"
        loading="lazy"
      />
      <div className="boutique-overlay" aria-hidden="true" />

      <div className="velora-container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '640px' }}>
          <span className="eyebrow">VELORA BOUTIQUE</span>
          <h2 className="headline-xl" style={{ marginTop: '1rem' }}>
            AN ADDRESS FOR INDULGENCE.
          </h2>
          <p className="body-muted" style={{ marginTop: '1.5rem', maxWidth: '480px' }}>
            Step inside an architectural sanctuary of dark walnut paneling, sculpted
            black marble tasting counters, and warm champagne-gold light—where every
            creation is presented like fine jewellery.
          </p>

          <div
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '1.75rem',
            }}
          >
            <MagneticButton
              onClick={() =>
                showToast('Private Salon tasting request noted — Atelier Concierge')
              }
            >
              <MapPin size={15} /> Request Private Tasting
            </MagneticButton>
            <span
              style={{
                fontSize: '0.74rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold-soft)',
              }}
            >
              By Appointment · Daily Tasting Salon
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
