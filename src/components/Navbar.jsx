import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { loadLatestResult } from '../utils/storage.js';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasSavedResult, setHasSavedResult] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setHasSavedResult(Boolean(loadLatestResult()));
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleSectionLink = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="navbar-wrap">
      <div className="container">
        <nav className="navbar" aria-label="Primary Navigation">
          <Link to="/" className="brand-link" aria-label="PERSONA Home">
            <BrandMark size={34} />
            <span>PERSONA</span>
          </Link>

          <div className="nav-links">
            <Link
              to="/"
              className={`nav-link ${location.pathname === '/' && !location.hash ? 'active' : ''}`}
            >
              Home
            </Link>
            <button
              type="button"
              className="nav-link"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
              onClick={() => handleSectionLink('discover')}
            >
              Discover
            </button>
            <button
              type="button"
              className="nav-link"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
              onClick={() => handleSectionLink('how-it-works')}
            >
              How It Works
            </button>
            <button
              type="button"
              className="nav-link"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
              onClick={() => handleSectionLink('about')}
            >
              About
            </button>
          </div>

          <div className="nav-actions nav-actions-desktop">
            {hasSavedResult && location.pathname !== '/results' && (
              <Link to="/results" className="btn btn-secondary btn-sm">
                <Sparkles size={15} aria-hidden="true" />
                My Result
              </Link>
            )}
            <Link to="/quiz" className="btn btn-primary btn-sm">
              Start Your Journey
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div id="mobile-navigation-drawer" className="mobile-drawer">
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <button
            type="button"
            className="nav-link"
            style={{ textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer' }}
            onClick={() => handleSectionLink('discover')}
          >
            Discover
          </button>
          <button
            type="button"
            className="nav-link"
            style={{ textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer' }}
            onClick={() => handleSectionLink('how-it-works')}
          >
            How It Works
          </button>
          <button
            type="button"
            className="nav-link"
            style={{ textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer' }}
            onClick={() => handleSectionLink('about')}
          >
            About
          </button>
          {hasSavedResult && (
            <Link to="/results" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>
              <Sparkles size={16} aria-hidden="true" />
              View Saved Result
            </Link>
          )}
          <Link to="/quiz" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
            Start Your Journey
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
