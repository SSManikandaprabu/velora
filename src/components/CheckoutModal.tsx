import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MagneticButton } from './MagneticButton';
import './Overlays.css';

interface FormErrors {
  fullName?: string;
  email?: string;
  address?: string;
  city?: string;
  postalCode?: string;
}

export const CheckoutModal: React.FC = () => {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, subtotal } = useStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'concierge'>('card');
  const [errors, setErrors] = useState<FormErrors>({});
  const [sandboxSubmitted, setSandboxSubmitted] = useState(false);

  if (!isCheckoutOpen) return null;

  const validate = () => {
    const next: FormErrors = {};
    if (!fullName.trim()) next.fullName = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Valid email is required';
    if (!address.trim()) next.address = 'Delivery address is required';
    if (!city.trim()) next.city = 'City is required';
    if (!postalCode.trim()) next.postalCode = 'Postal code is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSandboxSubmitted(true);
  };

  const handleClose = () => {
    setSandboxSubmitted(false);
    setIsCheckoutOpen(false);
  };

  return (
    <div
      className="overlay-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Sandbox Checkout"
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
            marginBottom: '1.25rem',
          }}
        >
          <div>
            <span className="eyebrow">SANDBOX / DEMO CHECKOUT</span>
            <h2 className="headline-md" style={{ marginTop: '0.35rem' }}>
              Complete Your Selection
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close checkout"
            onClick={handleClose}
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

        {/* Explicit Sandbox Notice */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.85rem',
            padding: '0.9rem 1.1rem',
            borderRadius: 4,
            background: 'rgba(201, 164, 106, 0.08)',
            border: '1px solid var(--border-gold-strong)',
            marginBottom: '1.75rem',
            fontSize: '0.84rem',
            color: 'var(--gold-soft)',
          }}
        >
          <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Sandbox Mode:</strong> No live payment gateway is connected. Submitting
            this form validates your details and previews a demo order summary without
            charging any payment method.
          </span>
        </div>

        {sandboxSubmitted ? (
          <div style={{ textAlign: 'center', paddingBlock: '2rem' }}>
            <CheckCircle2
              size={44}
              color="#C9A46A"
              strokeWidth={1.3}
              style={{ marginInline: 'auto', marginBottom: '1rem' }}
            />
            <h3 className="headline-md">Demo Order Request Validated</h3>
            <p
              className="body-muted"
              style={{ maxWidth: 480, marginInline: 'auto', marginTop: '0.75rem' }}
            >
              Thank you, {fullName}. Your sandbox request for {cart.length} line item(s)
              (${subtotal} demo total) via{' '}
              {paymentMethod === 'card'
                ? 'Card Gateway (Sandbox)'
                : paymentMethod === 'apple'
                ? 'Express Wallet (Sandbox)'
                : 'Boutique Concierge Invoice'}{' '}
              has been validated. No real payment was processed.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <MagneticButton onClick={handleClose}>Return to VELORA</MagneticButton>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.25rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  color: 'var(--warm-ivory)',
                }}
              >
                Customer & Delivery Details
              </h3>

              <div>
                <input
                  type="text"
                  placeholder="Full Name *"
                  className="velora-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                {errors.fullName && (
                  <span style={{ fontSize: '0.75rem', color: '#e58f7c' }}>
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email Address *"
                  className="velora-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <span style={{ fontSize: '0.75rem', color: '#e58f7c' }}>
                    {errors.email}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Street Address *"
                  className="velora-input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                {errors.address && (
                  <span style={{ fontSize: '0.75rem', color: '#e58f7c' }}>
                    {errors.address}
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <input
                    type="text"
                    placeholder="City *"
                    className="velora-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  {errors.city && (
                    <span style={{ fontSize: '0.75rem', color: '#e58f7c' }}>
                      {errors.city}
                    </span>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Postal Code *"
                    className="velora-input"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                  />
                  {errors.postalCode && (
                    <span style={{ fontSize: '0.75rem', color: '#e58f7c' }}>
                      {errors.postalCode}
                    </span>
                  )}
                </div>
              </div>

              <div style={{ marginTop: '0.5rem' }}>
                <span
                  style={{
                    display: 'block',
                    fontSize: '0.72rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-champagne)',
                    marginBottom: '0.6rem',
                  }}
                >
                  Payment Method (Sandbox)
                </span>
                <div style={{ display: 'grid', gap: '0.55rem' }}>
                  {[
                    { id: 'card', label: 'Credit / Debit Card (Gateway Not Connected)' },
                    { id: 'apple', label: 'Express Digital Wallet (Sandbox)' },
                    { id: 'concierge', label: 'Boutique Concierge Reservation' },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.7rem',
                        padding: '0.72rem 0.9rem',
                        border:
                          paymentMethod === opt.id
                            ? '1px solid var(--gold-champagne)'
                            : '1px solid var(--border-gold-subtle)',
                        borderRadius: 4,
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                      }}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === opt.id}
                        onChange={() =>
                          setPaymentMethod(opt.id as 'card' | 'apple' | 'concierge')
                        }
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(16, 9, 5, 0.72)',
                border: '1px solid var(--border-gold-subtle)',
                borderRadius: 4,
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    marginBottom: '1rem',
                  }}
                >
                  Order Summary
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.88rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span>
                        {product.name} × {quantity}
                      </span>
                      <span style={{ color: 'var(--warm-ivory)' }}>
                        ${product.price * quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-gold-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                    Demo Total
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.85rem',
                      color: 'var(--gold-soft)',
                    }}
                  >
                    ${subtotal}
                  </span>
                </div>
              </div>

              <MagneticButton type="submit" style={{ width: '100%' }}>
                Validate Demo Order
              </MagneticButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
