import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MagneticButton } from './MagneticButton';
import './Overlays.css';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    subtotal,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    setIsCheckoutOpen,
  } = useStore();

  return (
    <>
      <div
        className={`cart-drawer-backdrop ${isCartOpen ? 'open' : ''}`}
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer ${isCartOpen ? 'open' : ''}`}
        aria-label="Shopping Bag"
        aria-hidden={!isCartOpen}
      >
        <div
          style={{
            padding: '1.5rem 1.75rem',
            borderBottom: '1px solid var(--border-gold-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.66rem',
                letterSpacing: '0.24em',
                color: 'var(--gold-champagne)',
                textTransform: 'uppercase',
              }}
            >
              ATELIER SELECTION
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.65rem',
                fontWeight: 400,
                color: 'var(--warm-ivory)',
              }}
            >
              Your Bag
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close bag"
            onClick={() => setIsCartOpen(false)}
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid var(--border-gold-subtle)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--warm-ivory)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 1.75rem' }}>
          {cart.length === 0 ? (
            <div
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: '1rem',
                color: 'var(--text-muted)',
              }}
            >
              <ShoppingBag size={36} strokeWidth={1.2} color="#C9A46A" />
              <p>Your VELORA bag is currently empty.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              {cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '78px 1fr',
                    gap: '1.1rem',
                    paddingBottom: '1.35rem',
                    borderBottom: '1px solid rgba(244, 235, 221, 0.08)',
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: 78,
                      height: 92,
                      objectFit: 'cover',
                      borderRadius: 4,
                      border: '1px solid var(--border-gold-subtle)',
                    }}
                  />

                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.15rem',
                            fontWeight: 400,
                            color: 'var(--warm-ivory)',
                          }}
                        >
                          {product.name}
                        </h3>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {product.weight}
                        </span>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => removeFromCart(product.id)}
                        style={{ color: 'var(--text-muted)', alignSelf: 'flex-start' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '0.75rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1px solid var(--border-gold-subtle)',
                          borderRadius: 999,
                          padding: '0.2rem 0.55rem',
                          gap: '0.75rem',
                        }}
                      >
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontSize: '0.84rem', minWidth: 16, textAlign: 'center' }}>
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.2rem',
                          color: 'var(--gold-soft)',
                        }}
                      >
                        ${product.price * quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              padding: '1.5rem 1.75rem 2rem',
              borderTop: '1px solid var(--border-gold-subtle)',
              background: '#100905',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '0.45rem',
              }}
            >
              <span style={{ fontSize: '0.78rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Estimated Subtotal (Demo)
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.75rem',
                  color: 'var(--gold-soft)',
                }}
              >
                ${subtotal}
              </span>
            </div>
            <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '1.35rem' }}>
              Complimentary champagne-gold ribbon wrapping included.
            </p>

            <MagneticButton
              style={{ width: '100%' }}
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
            >
              Proceed to Checkout
            </MagneticButton>
          </div>
        )}
      </aside>
    </>
  );
};
