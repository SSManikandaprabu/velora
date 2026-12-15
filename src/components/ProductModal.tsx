import React, { useState, useEffect } from 'react';
import { X, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MagneticButton } from './MagneticButton';
import './Overlays.css';

export const ProductModal: React.FC = () => {
  const { activeProduct, setActiveProduct, addToCart, toggleWishlist, wishlist, setIsCartOpen } =
    useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [activeProduct]);

  if (!activeProduct) return null;

  const isWished = wishlist.includes(activeProduct.id);

  return (
    <div
      className="overlay-backdrop"
      onClick={() => setActiveProduct(null)}
      role="dialog"
      aria-modal="true"
      aria-label={activeProduct.name}
    >
      <div className="luxury-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close product details"
          onClick={() => setActiveProduct(null)}
        >
          <X size={18} />
        </button>

        <div className="product-modal-grid">
          <div style={{ background: '#0b0603' }}>
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              className="product-modal-img"
            />
          </div>

          <div
            style={{
              padding: 'clamp(1.75rem, 3.5vw, 3rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '1.15rem',
            }}
          >
            <span className="eyebrow">
              {activeProduct.number} · {activeProduct.cocoaPercentage}
            </span>

            <h2 className="headline-md" style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}>
              {activeProduct.name}
            </h2>

            <p className="body-muted">{activeProduct.description}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {activeProduct.tastingNotes.map((note) => (
                <span
                  key={note}
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    padding: '0.35rem 0.85rem',
                    border: '1px solid var(--border-gold-subtle)',
                    borderRadius: 999,
                    color: 'var(--gold-soft)',
                  }}
                >
                  {note}
                </span>
              ))}
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--warm-ivory)', fontWeight: 500 }}>Composition:</strong>{' '}
              {activeProduct.ingredientsSummary}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '1rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border-gold-subtle)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.1rem',
                  color: 'var(--gold-soft)',
                }}
              >
                ${activeProduct.price}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Demo Price · {activeProduct.weight}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1rem',
                marginTop: '0.4rem',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1px solid var(--border-gold-strong)',
                  borderRadius: 999,
                  padding: '0.68rem 1rem',
                  gap: '1rem',
                }}
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus size={14} />
                </button>
                <span style={{ minWidth: 20, textAlign: 'center', fontSize: '0.92rem' }}>
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>

              <MagneticButton
                onClick={() => {
                  addToCart(activeProduct, qty);
                  setActiveProduct(null);
                  setIsCartOpen(true);
                }}
              >
                <ShoppingBag size={15} /> Add to Bag
              </MagneticButton>

              <button
                type="button"
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(activeProduct.id)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  border: '1px solid var(--border-gold-subtle)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isWished ? 'var(--gold-champagne)' : 'var(--warm-ivory)',
                }}
              >
                <Heart size={17} fill={isWished ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
