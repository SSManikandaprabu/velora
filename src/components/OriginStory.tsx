import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    num: '01',
    title: 'Carefully Selected Ingredients',
    desc: 'Fine-flavour cocoa beans paired with pure cocoa butter, roasted nuts, and botanical infusions chosen for clarity of taste.',
  },
  {
    num: '02',
    title: 'Artisan-Inspired Craftsmanship',
    desc: 'Small-batch roasting, seventy-two hour stone conching, and hand-tempered marble finishes guided by seasoned chocolatiers.',
  },
  {
    num: '03',
    title: 'Extraordinary Flavour Experiences',
    desc: 'Each creation is composed like a fragrance—opening with bright top notes and lingering in a velvety dark finish.',
  },
];

export const OriginStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Image expands from narrow vertical crop to full frame
      gsap.fromTo(
        mediaWrapRef.current,
        { clipPath: 'inset(8% 12% 8% 12%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'center center',
            scrub: 0.9,
          },
        }
      );

      // Cocoa beans slowly move across the frame
      gsap.fromTo(
        imgRef.current,
        { xPercent: -6, scale: 1.08 },
        {
          xPercent: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Line-by-line editorial reveal
      gsap.fromTo(
        textRefs.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="origin" ref={sectionRef} className="origin-section">
      <div className="velora-container origin-grid">
        <div ref={mediaWrapRef} className="origin-media-wrap">
          <img
            ref={imgRef}
            src="/images/origin-cocoa-beans.jpg"
            alt="Roasted artisanal cocoa beans"
            className="origin-media-img"
            loading="lazy"
          />
        </div>

        <div>
          <div
            ref={(el) => {
              if (el) textRefs.current[0] = el;
            }}
          >
            <span className="eyebrow">THE ORIGIN OF EXCELLENCE</span>
            <h2 className="headline-lg" style={{ marginTop: '1.15rem' }}>
              EVERY GREAT EXPERIENCE BEGINS WITH AN ORIGIN.
            </h2>
          </div>

          <p
            className="body-muted"
            style={{ marginTop: '1.5rem' }}
            ref={(el) => {
              if (el) textRefs.current[1] = el;
            }}
          >
            True chocolate begins long before the atelier—in warm cacao groves where
            sunlight, fermentation, and careful roasting unlock deep aromatic character.
            At VELORA, we honour the bean at every step, preserving its natural richness
            without shortcuts.
          </p>

          <div className="origin-pillars">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.num}
                className="origin-pillar"
                ref={(el) => {
                  if (el) textRefs.current[i + 2] = el;
                }}
              >
                <span className="origin-pillar-num">{pillar.num}</span>
                <div>
                  <h3 className="origin-pillar-title">{pillar.title}</h3>
                  <p className="body-muted" style={{ fontSize: '0.92rem' }}>
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
