import React from 'react';
import { X, Heart, Plus } from 'lucide-react';
import { SIGNATURE_PRODUCTS } from '../data/veloraData';
import { useStore } from '../context/StoreContext';
import './Overlays.css';

export const AccountModal: React.FC = () => {
  const {
    isAccountOpen,
    setIsAccountOpen,
    wishlist,
    toggleWishlist,
    addToCart,
    setActiveProduct,
  } = useStore();

  if (!isAccountOpen) return null;

  const savedProducts = SIGNATURE_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div
      className="overlay-backdrop"
      onClick={() => setIsAccountOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Member Profile and Wishlist"
    >
      <div
        className="luxury-modal"
        style={{ maxWidth: 680, padding: 'clamp(1.5rem, 3.5vw, 2.75rem)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <div>
            <span className="eyebrow">PRIVATE CLIENTELE</span>
            <h2 className="headline-md" style={{ marginTop: '0.35rem' }}>
              Saved Selection & Wishlist
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close account modal"
            onClick={() => setIsAccountOpen(false)}
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid var(--border-gold-subtle)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <p className="body-muted" style={{ marginBottom: '1.75rem', fontSize: '0.9rem' }}>
          Guest Connoisseur Session · Curate your personal VELORA tasting list below.
        </p>

        {savedProducts.length === 0 ? (
          <div
            style={{
              padding: '2.5rem',
              textAlign: 'center',
              border: '1px dashed var(--border-gold-subtle)',
              borderRadius: 4,
              color: 'var(--text-muted)',
            }}
          >
            <Heart size={28} strokeWidth={1.2} color="#C9A46A" style={{ marginInline: 'auto', marginBottom: '0.75rem' }} />
            <p>Your wishlist is empty. Tap the heart icon on any creation to save it.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {savedProducts.map((product) => (
              <div
                key={product.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  padding: '0.9rem',
                  border: '1px solid var(--border-gold-subtle)',
                  borderRadius: 4,
                  background: 'rgba(16, 9, 5, 0.5)',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}
                  onClick={() => {
                    setIsAccountOpen(false);
                    setActiveProduct(product);
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 4 }}
                  />
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                      {product.name}
                    </h3>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gold-soft)' }}>
                      ${product.price} Demo · {product.weight}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <button
                    type="button"
                    className="btn-luxury"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.68rem' }}
                    onClick={() => addToCart(product, 1)}
                  >
                    <Plus size={13} /> Add
                  </button>
                  <button
                    type="button"
                    aria-label="Remove from wishlist"
                    onClick={() => toggleWishlist(product.id)}
                    style={{ color: 'var(--gold-champagne)', padding: '0.4rem' }}
                  >
                    <Heart size={16} fill="currentColor" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
