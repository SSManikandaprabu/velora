import React, { useMemo, useState } from 'react';
import { X, Search, Plus } from 'lucide-react';
import { SIGNATURE_PRODUCTS } from '../data/veloraData';
import { useStore } from '../context/StoreContext';
import './Overlays.css';

const CATEGORIES = ['All', 'Dark', 'Praline', 'Hazelnut', 'Truffles', 'Gifting'];

export const SearchOverlay: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchFilterCategory,
    setSearchFilterCategory,
    setActiveProduct,
    addToCart,
  } = useStore();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return SIGNATURE_PRODUCTS.filter((p) => {
      const catMatch =
        searchFilterCategory === 'All' || p.category === searchFilterCategory;
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tastingNotes.some((n) => n.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [query, searchFilterCategory]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="overlay-backdrop"
      onClick={() => setIsSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search and filter collection"
    >
      <div
        className="luxury-modal"
        style={{ padding: 'clamp(1.5rem, 3.5vw, 3rem)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.75rem',
          }}
        >
          <div>
            <span className="eyebrow">ATELIER CATALOGUE</span>
            <h2 className="headline-md" style={{ marginTop: '0.4rem' }}>
              Explore Creations
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close search"
            onClick={() => setIsSearchOpen(false)}
            style={{
              width: 40,
              height: 40,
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

        <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
          <Search
            size={17}
            style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--gold-champagne)',
            }}
          />
          <input
            type="search"
            className="velora-input"
            style={{ paddingLeft: '2.75rem' }}
            placeholder="Search by flavour, cacao, praline, truffle..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
          {CATEGORIES.map((cat) => {
            const active = searchFilterCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSearchFilterCategory(cat)}
                style={{
                  padding: '0.45rem 1.05rem',
                  borderRadius: 999,
                  fontSize: '0.72rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  border: active
                    ? '1px solid var(--gold-champagne)'
                    : '1px solid var(--border-gold-subtle)',
                  background: active ? 'var(--gold-champagne)' : 'transparent',
                  color: active ? 'var(--bg-primary)' : 'var(--warm-ivory)',
                  transition: 'all 0.25s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="body-muted" style={{ textAlign: 'center', paddingBlock: '3rem' }}>
            No creations match your search. Try another tasting note.
          </p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1.35rem',
            }}
          >
            {filtered.map((product) => (
              <div
                key={product.id}
                style={{
                  border: '1px solid var(--border-gold-subtle)',
                  borderRadius: 4,
                  overflow: 'hidden',
                  background: 'rgba(16, 9, 5, 0.65)',
                }}
              >
                <div
                  style={{ aspectRatio: '4/3.5', overflow: 'hidden', cursor: 'pointer' }}
                  onClick={() => {
                    setIsSearchOpen(false);
                    setActiveProduct(product);
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1rem 1.15rem' }}>
                  <span
                    style={{
                      fontSize: '0.66rem',
                      letterSpacing: '0.18em',
                      color: 'var(--gold-champagne)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {product.category} · ${product.price} Demo
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.25rem',
                      marginTop: '0.25rem',
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setActiveProduct(product);
                    }}
                  >
                    {product.name}
                  </h3>
                  <button
                    type="button"
                    className="btn-luxury"
                    style={{
                      marginTop: '0.85rem',
                      width: '100%',
                      padding: '0.55rem 1rem',
                      fontSize: '0.68rem',
                    }}
                    onClick={() => addToCart(product, 1)}
                  >
                    <Plus size={13} /> Add to Bag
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
