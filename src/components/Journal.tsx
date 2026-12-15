import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/veloraData';
import { useStore } from '../context/StoreContext';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

export const Journal: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const { setActiveArticle } = useStore();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.85,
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
    <section id="journal" ref={sectionRef} className="journal-section">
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
            <span className="eyebrow">JOURNAL — STORIES OF CHOCOLATE</span>
            <h2 className="headline-lg" style={{ marginTop: '0.9rem' }}>
              THE WORLD OF VELORA.
            </h2>
          </div>
          <p className="body-muted" style={{ maxWidth: '400px' }}>
            Essays on cacao terroir, the physics of tempering, and the rituals of
            sensory pairing.
          </p>
        </div>

        <div className="journal-grid">
          {JOURNAL_ARTICLES.map((article, idx) => (
            <article
              key={article.id}
              ref={(el) => {
                if (el) cardsRef.current[idx] = el;
              }}
              className="journal-card"
              onClick={() => setActiveArticle(article)}
            >
              <div className="journal-card-img-wrap">
                <img src={article.image} alt={article.title} loading="lazy" />
              </div>

              <div
                style={{
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                  flex: 1,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.68rem',
                    letterSpacing: '0.22em',
                    color: 'var(--gold-champagne)',
                  }}
                >
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="headline-md" style={{ fontSize: '1.7rem' }}>
                  {article.title}
                </h3>

                <p className="body-muted" style={{ fontSize: '0.92rem', flex: 1 }}>
                  {article.excerpt}
                </p>

                <span
                  style={{
                    marginTop: '0.75rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.72rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-soft)',
                  }}
                >
                  Read Essay <ArrowUpRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
