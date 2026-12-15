import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './Overlays.css';

export const EditorialModals: React.FC = () => {
  const { activeExperience, setActiveExperience, activeArticle, setActiveArticle } =
    useStore();

  return (
    <>
      {/* Experience Lightbox */}
      {activeExperience && (
        <div
          className="overlay-backdrop"
          onClick={() => setActiveExperience(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeExperience.title}
        >
          <div
            className="luxury-modal"
            style={{ maxWidth: 880 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close experience view"
              onClick={() => setActiveExperience(null)}
            >
              <X size={18} />
            </button>

            <img
              src={activeExperience.image}
              alt={activeExperience.title}
              style={{ width: '100%', maxHeight: '56vh', objectFit: 'cover' }}
            />

            <div style={{ padding: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              <span className="eyebrow">{activeExperience.category}</span>
              <h2 className="headline-md" style={{ marginTop: '0.6rem' }}>
                {activeExperience.title}
              </h2>
              <p className="body-muted" style={{ marginTop: '0.85rem' }}>
                {activeExperience.description}
              </p>
              <p
                style={{
                  marginTop: '1rem',
                  fontSize: '0.84rem',
                  color: 'var(--gold-soft)',
                  letterSpacing: '0.06em',
                }}
              >
                Sommelier Note: {activeExperience.pairing}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Journal Article Reader */}
      {activeArticle && (
        <div
          className="overlay-backdrop"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            className="luxury-modal"
            style={{ maxWidth: 820 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close article"
              onClick={() => setActiveArticle(null)}
            >
              <X size={18} />
            </button>

            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              style={{ width: '100%', maxHeight: '46vh', objectFit: 'cover' }}
            />

            <div style={{ padding: 'clamp(1.75rem, 4vw, 3.25rem)' }}>
              <div
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  fontSize: '0.7rem',
                  letterSpacing: '0.24em',
                  color: 'var(--gold-champagne)',
                }}
              >
                <span>{activeArticle.category}</span>
                <span>·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h2 className="headline-lg" style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)', marginTop: '0.85rem' }}>
                {activeArticle.title}
              </h2>

              <div
                style={{
                  marginTop: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                }}
              >
                {activeArticle.paragraphs.map((p, idx) => (
                  <p key={idx} className="body-muted" style={{ fontSize: '1.02rem' }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
