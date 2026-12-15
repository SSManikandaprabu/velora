import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Plus, ArrowUpRight } from 'lucide-react';
import { SIGNATURE_PRODUCTS } from '../data/veloraData';
import { useStore } from '../context/StoreContext';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);

export const CollectionGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeBg, setActiveBg] = useState('#160B06');
  const { setActiveProduct, addToCart, toggleWishlist, wishlist, openShopWithCategory } =
    useStore();

  const signatureFour = SIGNATURE_PRODUCTS.slice(0, 4);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${Math.max(900, track.scrollWidth - window.innerWidth + 300)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              signatureFour.length - 1,
              Math.floor(self.progress * signatureFour.length)
            );
            setActiveBg(signatureFour[idx].accentBg);
          },
        },
      });
    });

    return () => mm.revert();
  }, [signatureFour]);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="collection-section"
      style={{ backgroundColor: activeBg }}
    >
      <div ref={pinRef} className="collection-pin-wrap">
        <div className="velora-container collection-header">
          <div>
            <span className="eyebrow">SIGNATURE COLLECTION</span>
            <h2 className="headline-lg" style={{ marginTop: '0.9rem' }}>
              CRAFTED TO PERFECTION.
            </h2>
            <p className="body-muted" style={{ marginTop: '0.5rem' }}>
              Four expressions. Infinite indulgence.
            </p>
          </div>

          <button
            type="button"
            className="btn-luxury-ghost"
            onClick={() => openShopWithCategory('All')}
          >
            View All Creations <ArrowUpRight size={15} />
          </button>
        </div>

        <div ref={trackRef} className="collection-track">
          {signatureFour.map((product) => {
            const isWished = wishlist.includes(product.id);
            return (
              <article key={product.id} className="product-card">
                <div
                  className="product-card-media"
                  onClick={() => setActiveProduct(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-card-img"
                    loading="lazy"
                  />
                  <div className="product-card-hover-overlay">
                    <p
                      style={{
                        fontSize: '0.84rem',
                        color: 'var(--warm-ivory)',
                        lineHeight: 1.55,
                      }}
                    >
                      {product.description}
                    </p>
                    <span
                      style={{
                        marginTop: '0.85rem',
                        fontSize: '0.7rem',
                        letterSpacing: '0.2em',
                        color: 'var(--gold-champagne)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Inspect Creation →
                    </span>
                  </div>
                </div>

                <div className="product-card-body">
                  <div className="product-card-top">
                    <span>{product.number} / {product.cocoaPercentage}</span>
                    <button
                      type="button"
                      aria-label={`Save ${product.name} to wishlist`}
                      onClick={() => toggleWishlist(product.id)}
                      style={{
                        color: isWished ? 'var(--gold-champagne)' : 'var(--text-muted)',
                      }}
                    >
                      <Heart
                        size={16}
                        fill={isWished ? 'currentColor' : 'none'}
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>

                  <h3
                    className="product-card-title"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveProduct(product)}
                  >
                    {product.name}
                  </h3>
                  <p className="body-muted" style={{ fontSize: '0.9rem' }}>
                    {product.subtitle}
                  </p>

                  <div className="product-card-footer">
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.45rem',
                          color: 'var(--gold-soft)',
                        }}
                      >
                        ${product.price}
                      </span>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '0.64rem',
                          letterSpacing: '0.14em',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                        }}
                      >
                        Demo Price · {product.weight}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn-luxury"
                      style={{ padding: '0.62rem 1.15rem', fontSize: '0.68rem' }}
                      onClick={() => addToCart(product, 1)}
                    >
                      <Plus size={14} /> Add
                    </button>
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
