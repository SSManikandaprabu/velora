import React, { useEffect, useState } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';
import { useStore } from '../context/StoreContext';
import './Navigation.css';

interface NavigationProps {
  onNavigate: (targetId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Collections', target: 'collections' },
  { label: 'Our Story', target: 'origin' },
  { label: 'Craftsmanship', target: 'craftsmanship' },
  { label: 'Experience', target: 'experience' },
  { label: 'Journal', target: 'journal' },
];

export const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    totalItems,
    setIsCartOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    openShopWithCategory,
  } = useStore();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header className={`velora-nav ${scrolled ? 'scrolled' : ''}`}>
        <a
          href="#hero"
          aria-label="VELORA Home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
        >
          <BrandLogo size="sm" />
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.target}>
                <a
                  href={`#${item.target}`}
                  className="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.target);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon-btn"
            aria-label="Search creations"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search size={18} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            aria-label="Member account and wishlist"
            onClick={() => setIsAccountOpen(true)}
          >
            <User size={18} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            aria-label={`Shopping bag with ${totalItems} items`}
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {totalItems > 0 && <span className="nav-bag-badge">{totalItems}</span>}
          </button>

          <MagneticButton
            className="nav-shop-btn"
            onClick={() => openShopWithCategory('All')}
          >
            Shop Now
          </MagneticButton>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Full-Screen Luxury Mobile Navigation */}
      <div
        className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'absolute',
            top: '1.35rem',
            right: 'var(--gutter)',
            color: 'var(--warm-ivory)',
            padding: '0.5rem',
          }}
        >
          <X size={26} strokeWidth={1.4} />
        </button>

        <BrandLogo size="md" showSubtitle />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.15rem',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              className="mobile-menu-link"
              onClick={() => handleLinkClick(item.target)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <MagneticButton
          onClick={() => {
            setMobileOpen(false);
            openShopWithCategory('All');
          }}
        >
          Shop Collection
        </MagneticButton>
      </div>
    </>
  );
};
