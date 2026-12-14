import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';

export default function Hero({ savedResult, onExploreHowItWorks }) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Interactive Self-Discovery
            </span>

            <h1 className="hero-title">
              Discover the <span className="gradient-text">You Within.</span>
            </h1>

            <p className="hero-subtitle">
              Your personality is more than a label. Explore your unique traits, uncover your
              strengths, and discover what makes you different.
            </p>

            <div className="hero-cta-row">
              <Link to="/quiz" className="btn btn-primary btn-lg">
                Discover My Personality
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={onExploreHowItWorks}
              >
                <Compass size={18} aria-hidden="true" />
                Explore How It Works
              </button>
            </div>

            {savedResult && (
              <div
                style={{
                  marginTop: '20px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  padding: '10px 16px',
                  borderRadius: '14px',
                  background: 'rgba(155, 92, 255, 0.1)',
                  border: '1px solid rgba(200, 166, 255, 0.25)',
                  fontSize: '0.9rem',
                }}
              >
                <span style={{ color: 'var(--text-secondary)' }}>
                  Saved profile:{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>
                    {savedResult.archetype?.name}
                  </strong>
                </span>
                <Link
                  to="/results"
                  style={{
                    color: '#FF7EC0',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  Revisit Result
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}

            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <span className="hero-meta-value">16</span>
                <span className="hero-meta-label">Thoughtful Questions</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-value">4 Dimensions</span>
                <span className="hero-meta-label">Balanced Scoring</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-value">16 Archetypes</span>
                <span className="hero-meta-label">Original Profiles</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-value">~3 Min</span>
                <span className="hero-meta-label">Instant PNG Card</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual-wrap"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <div
              className="glass-card"
              style={{
                width: '100%',
                maxWidth: '460px',
                padding: '28px',
                position: 'relative',
                overflow: 'hidden',
                background:
                  'radial-gradient(circle at 30% 20%, rgba(255,61,154,0.16), transparent 55%), radial-gradient(circle at 80% 80%, rgba(155,92,255,0.2), transparent 55%), rgba(18,18,27,0.78)',
              }}
            >
              {/* Floating subtle badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(9, 9, 15, 0.72)',
                  border: '1px solid rgba(255, 61, 154, 0.38)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#ff96ca',
                }}
              >
                Spark • Vision
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  bottom: '22px',
                  right: '20px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(9, 9, 15, 0.72)',
                  border: '1px solid rgba(155, 92, 255, 0.42)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#c8a6ff',
                }}
              >
                Heart • Explore
              </motion.div>

              <svg
                viewBox="0 0 400 380"
                width="400"
                height="380"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Abstract geometric crystal illustration representing the four dimensions of personality"
              >
                <defs>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF3D9A" stopOpacity="0.52" />
                    <stop offset="55%" stopColor="#9B5CFF" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#09090F" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="prismFaceA" x1="120" y1="60" x2="290" y2="280" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF3D9A" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#9B5CFF" stopOpacity="0.55" />
                  </linearGradient>
                  <linearGradient id="prismFaceB" x1="200" y1="65" x2="200" y2="315" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C8A6FF" stopOpacity="0.78" />
                    <stop offset="100%" stopColor="#12121B" stopOpacity="0.88" />
                  </linearGradient>
                  <linearGradient id="orbitStroke" x1="60" y1="90" x2="340" y2="290" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF3D9A" />
                    <stop offset="50%" stopColor="#9B5CFF" />
                    <stop offset="100%" stopColor="#C8A6FF" />
                  </linearGradient>
                </defs>

                <circle cx="200" cy="190" r="145" fill="url(#coreGlow)" />

                {/* Orbital rings */}
                <ellipse
                  cx="200"
                  cy="190"
                  rx="150"
                  ry="62"
                  transform="rotate(-22 200 190)"
                  stroke="url(#orbitStroke)"
                  strokeOpacity="0.38"
                  strokeWidth="1.4"
                  strokeDasharray="6 6"
                />
                <ellipse
                  cx="200"
                  cy="190"
                  rx="138"
                  ry="54"
                  transform="rotate(28 200 190)"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.2"
                />

                {/* Outer crystal prism */}
                <polygon
                  points="200,56 304,152 268,288 132,288 96,152"
                  fill="rgba(18, 18, 27, 0.72)"
                  stroke="url(#orbitStroke)"
                  strokeWidth="2.2"
                />
                {/* Left shaded facet */}
                <polygon
                  points="200,56 96,152 200,192"
                  fill="url(#prismFaceA)"
                  fillOpacity="0.34"
                />
                {/* Right luminous facet */}
                <polygon
                  points="200,56 304,152 200,192"
                  fill="url(#prismFaceB)"
                  fillOpacity="0.38"
                />
                {/* Bottom facets */}
                <polygon
                  points="96,152 132,288 200,192"
                  fill="rgba(155, 92, 255, 0.16)"
                />
                <polygon
                  points="304,152 268,288 200,192"
                  fill="rgba(255, 61, 154, 0.14)"
                />
                <polygon
                  points="132,288 268,288 200,192"
                  fill="rgba(9, 9, 15, 0.65)"
                />

                {/* Facet edges */}
                <path
                  d="M200 56V192M96 152L200 192L304 152M132 288L200 192L268 288"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.4"
                />

                {/* Core node & dimension satellites */}
                <circle cx="200" cy="192" r="14" fill="#09090F" stroke="#FF3D9A" strokeWidth="2.5" />
                <circle cx="200" cy="192" r="6" fill="#FF3D9A" />

                <circle cx="200" cy="56" r="5" fill="#C8A6FF" />
                <circle cx="304" cy="152" r="5" fill="#FF3D9A" />
                <circle cx="96" cy="152" r="5" fill="#9B5CFF" />
                <circle cx="268" cy="288" r="4.5" fill="#C8A6FF" />
                <circle cx="132" cy="288" r="4.5" fill="#FF3D9A" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
