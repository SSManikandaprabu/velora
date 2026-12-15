import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

interface FooterProps {
  onNavigate: (targetId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const { showToast, openShopWithCategory } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Welcome to the VELORA Private Salon');
    setEmail('');
  };

  return (
    <footer
      style={{
        backgroundColor: '#0A0503',
        borderTop: '1px solid var(--border-gold-subtle)',
        paddingTop: '4.5rem',
        paddingBottom: '2.5rem',
      }}
    >
      <div className="velora-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '3rem',
            paddingBottom: '3.5rem',
            borderBottom: '1px solid rgba(244, 235, 221, 0.08)',
          }}
        >
          <div>
            <BrandLogo size="md" showSubtitle />
            <p className="body-muted" style={{ marginTop: '1.25rem', fontSize: '0.88rem', maxWidth: 280 }}>
              More than chocolate. A luxurious sensory experience crafted for true
              connoisseurs.
            </p>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--gold-champagne)',
                marginBottom: '1.15rem',
              }}
            >
              Maison
            </h3>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.7rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              {[
                { label: 'Our Story', target: 'origin' },
                { label: 'Signature Collection', target: 'collections' },
                { label: 'Craftsmanship', target: 'craftsmanship' },
                { label: 'The Experience', target: 'experience' },
                { label: 'Journal', target: 'journal' },
              ].map((item) => (
                <li key={item.target}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    style={{ transition: 'color 0.25s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#F4EBDD')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#A99A89')}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--gold-champagne)',
                marginBottom: '1.15rem',
              }}
            >
              Clientele
            </h3>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.7rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>
                <button type="button" onClick={() => openShopWithCategory('All')}>
                  All Creations
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openShopWithCategory('Gifting')}>
                  Luxury Gifting
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('boutique')}>
                  Private Boutique
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--gold-champagne)',
                marginBottom: '1.15rem',
              }}
            >
              Private Invitation
            </h3>
            <p className="body-muted" style={{ fontSize: '0.86rem', marginBottom: '1rem' }}>
              Receive seasonal tasting notes and limited reserve releases.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="email"
                required
                placeholder="Your email address"
                className="velora-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                aria-label="Subscribe"
                style={{
                  paddingInline: '1rem',
                  borderRadius: 4,
                  border: '1px solid var(--border-gold-strong)',
                  color: 'var(--gold-champagne)',
                }}
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>© {new Date().getFullYear()} VELORA — Maison de Chocolat.</span>
          <span>Demo E-Commerce Showcase · Sandbox Checkout & Demo Pricing</span>
        </div>
      </div>
    </footer>
  );
};
