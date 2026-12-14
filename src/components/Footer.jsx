import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: '14px' }}>
              <BrandMark size={30} />
              <span>PERSONA</span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', maxWidth: '360px', margin: '12px 0 0' }}>
              Discover the You Within. An interactive self-reflection experience crafted to help you
              explore your natural energy, decisions, and everyday perspective.
            </p>
          </div>

          <div>
            <h3
              className="font-display"
              style={{ fontSize: '0.95rem', margin: '0 0 14px', color: 'var(--text-primary)' }}
            >
              Explore
            </h3>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                fontSize: '0.92rem',
                color: 'var(--text-secondary)',
              }}
            >
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('discover')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                    fontSize: 'inherit',
                  }}
                >
                  What You Will Discover
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('how-it-works')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                    fontSize: 'inherit',
                  }}
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('about')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                    fontSize: 'inherit',
                  }}
                >
                  About PERSONA
                </button>
              </li>
              <li>
                <Link to="/quiz" style={{ color: 'var(--accent-lavender)' }}>
                  Start Discovery Quiz
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="font-display"
              style={{ fontSize: '0.95rem', margin: '0 0 14px', color: 'var(--text-primary)' }}
            >
              Privacy &amp; Note
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: '0 0 12px' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Privacy-first:</strong> All quiz
              scoring runs locally in your browser. No accounts, servers, or personal data are
              collected—your latest profile is saved only in localStorage on your device.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', margin: 0 }}>
              <strong style={{ color: 'var(--text-secondary)' }}>Disclaimer:</strong> PERSONA is
              designed for entertainment and personal self-reflection. It is not a clinical,
              medical, or scientifically validated psychological assessment.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PERSONA. All rights reserved.</span>
          <span>Crafted for thoughtful self-discovery.</span>
        </div>
      </div>
    </footer>
  );
}
