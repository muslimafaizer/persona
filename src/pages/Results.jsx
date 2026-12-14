import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Compass,
  Copy,
  Download,
  HeartHandshake,
  Lightbulb,
  MessageSquare,
  RotateCcw,
  Scale,
  Share2,
  Sparkles,
  Sprout,
  Trash2,
  User,
} from 'lucide-react';
import ScoreCard from '../components/ScoreCard.jsx';
import ArchetypeVisual from '../components/ArchetypeVisual.jsx';
import ResultCard from '../components/ResultCard.jsx';
import { downloadResultCard } from '../utils/downloadCard.js';
import { clearLatestResult, clearQuizProgress, loadLatestResult, saveLatestResult } from '../utils/storage.js';

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const exportCardRef = useRef(null);

  const [result, setResult] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const incoming = location.state?.result;
    if (incoming && incoming.archetype) {
      saveLatestResult(incoming);
      setResult(incoming);
      return;
    }
    const stored = loadLatestResult();
    setResult(stored);
  }, [location.state]);

  useEffect(() => {
    if (!notification) return undefined;
    const timer = setTimeout(() => setNotification(null), 4000);
    return () => clearTimeout(timer);
  }, [notification]);

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
  };

  const buildShareText = () => {
    if (!result?.archetype) return '';
    const { archetype, dimensions } = result;
    const dimsSummary = dimensions
      .map((d) => `${d.name}: ${d.winner.label} (${d.winner.percentage}%)`)
      .join(' | ');
    return `My PERSONA Result: ${archetype.name} (${archetype.code}) — "${archetype.tagline}"\n${archetype.summary}\n\n${dimsSummary}\n\nDiscover yours with PERSONA.`;
  };

  const copyResultText = async () => {
    const text = buildShareText();
    if (!text) return false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('Result summary copied to your clipboard!');
        return true;
      }
    } catch {
      // Fallback below
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) {
        showToast('Result summary copied to your clipboard!');
        return true;
      }
    } catch {
      // Fall through to error message
    }

    showToast('Could not copy automatically. Please copy from your screen.', 'error');
    return false;
  };

  const handleShare = async () => {
    if (!result?.archetype) return;
    const text = buildShareText();

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `PERSONA: ${result.archetype.name}`,
          text,
        });
        showToast('Shared your personality profile!');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return;
        }
        // If native share fails for another reason, fall back cleanly to clipboard copy
      }
    }

    await copyResultText();
  };

  const handleDownloadPng = async () => {
    if (!result?.archetype || isDownloading) return;
    setIsDownloading(true);
    try {
      const filename = await downloadResultCard(exportCardRef.current, result.archetype.code);
      showToast(`Downloaded ${filename}`);
    } catch (err) {
      showToast(err?.message || 'Unable to generate PNG card right now.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleRetakeQuiz = () => {
    clearQuizProgress();
    navigate('/quiz?fresh=1');
  };

  const handleClearSaved = () => {
    clearLatestResult();
    clearQuizProgress();
    setResult(null);
    setConfirmClear(false);
    showToast('Saved personality result cleared from this device.');
  };

  if (!result || !result.archetype) {
    return (
      <section className="results-page">
        <div className="container">
          <div className="quiz-shell">
            <motion.div
              className="glass-card quiz-intro-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="eyebrow">
                <Compass size={14} aria-hidden="true" />
                No Saved Profile Yet
              </span>
              <h1
                className="section-heading"
                style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)', marginTop: '16px' }}
              >
                Your Personality Profile Awaits
              </h1>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  maxWidth: '520px',
                  margin: '0 auto 28px',
                }}
              >
                Complete our 16-question interactive discovery quiz to reveal your archetype, explore
                your natural strengths, and unlock a downloadable result card.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <Link to="/quiz" className="btn btn-primary btn-lg">
                  Start Your Discovery
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/" className="btn btn-secondary btn-lg">
                  Back to Home
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <AnimatePresence>
          {notification && (
            <motion.div
              className="toast-banner"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              role="status"
              aria-live="polite"
            >
              {notification.type === 'error' ? (
                <AlertCircle size={18} style={{ color: '#FF3D9A', flexShrink: 0 }} />
              ) : (
                <Check size={18} style={{ color: '#C8A6FF', flexShrink: 0 }} />
              )}
              <span>{notification.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    );
  }

  const { archetype, dimensions } = result;

  return (
    <section className="results-page">
      <div className="container">
        {/* TOP HERO RESULT */}
        <motion.div
          className="glass-card result-hero-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Your Personality Revealed!
              </span>
              <span className="archetype-code-badge">{archetype.code}</span>
            </div>

            <h1
              className="section-heading"
              style={{
                fontSize: 'clamp(2.1rem, 4.4vw, 3.25rem)',
                margin: '18px 0 8px',
              }}
            >
              {archetype.name}
            </h1>

            <p
              className="font-display gradient-accent-text"
              style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.38rem)',
                fontWeight: 700,
                margin: '0 0 18px',
              }}
            >
              {archetype.tagline}
            </p>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.03rem', margin: 0 }}>
              {archetype.summary}
            </p>

            <div className="action-toolbar">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleDownloadPng}
                disabled={isDownloading}
              >
                <Download size={17} aria-hidden="true" />
                {isDownloading ? 'Generating PNG...' : 'Download My Result'}
              </button>

              <button type="button" className="btn btn-secondary" onClick={handleShare}>
                <Share2 size={17} aria-hidden="true" />
                Share My Results
              </button>

              <button type="button" className="btn btn-secondary" onClick={copyResultText}>
                <Copy size={16} aria-hidden="true" />
                Copy Summary
              </button>

              <button type="button" className="btn btn-ghost" onClick={handleRetakeQuiz}>
                <RotateCcw size={16} aria-hidden="true" />
                Retake Quiz
              </button>

              <Link to="/" className="btn btn-ghost">
                Start New Discovery
              </Link>
            </div>

            <div style={{ marginTop: '18px' }}>
              {!confirmClear ? (
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => setConfirmClear(true)}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  Clear Saved Result
                </button>
              ) : (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                    padding: '8px 12px',
                    borderRadius: '12px',
                    background: 'rgba(255, 61, 154, 0.1)',
                    border: '1px solid rgba(255, 61, 154, 0.3)',
                    fontSize: '0.86rem',
                  }}
                >
                  <span>Remove saved result from this browser?</span>
                  <button
                    type="button"
                    className="btn btn-danger-ghost btn-sm"
                    onClick={handleClearSaved}
                  >
                    Yes, Clear
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirmClear(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <ArchetypeVisual dimensions={dimensions} code={archetype.code} />
          </div>
        </motion.div>

        {/* FOUR PERSONALITY DIMENSIONS */}
        <div style={{ marginTop: '48px' }}>
          <span className="eyebrow">Dimension Breakdown</span>
          <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
            Your Four Personality Dimensions
          </h2>
          <div className="dimensions-grid">
            {dimensions.map((dimension, idx) => (
              <ScoreCard key={dimension.id} dimension={dimension} index={idx} />
            ))}
          </div>
        </div>

        {/* PERSONALITY PROFILE SECTIONS (7 Sections) */}
        <div style={{ marginTop: '52px' }}>
          <span className="eyebrow">Deep Profile</span>
          <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
            Inside {archetype.name}
          </h2>

          <div className="profile-sections-grid">
            {/* 1. Who You Are */}
            <article className="glass-card profile-card profile-card-full">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <User size={20} style={{ color: 'var(--accent-pink)' }} aria-hidden="true" />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.28rem' }}>
                  1. Who You Are
                </h3>
              </div>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1rem' }}>
                {archetype.whoYouAre}
              </p>
            </article>

            {/* 2. Your Natural Strengths */}
            <article className="glass-card profile-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sparkles size={20} style={{ color: 'var(--accent-pink)' }} aria-hidden="true" />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  2. Your Natural Strengths
                </h3>
              </div>
              <ul className="profile-list">
                {archetype.strengths.map((item) => (
                  <li key={item}>
                    <Check
                      size={17}
                      style={{ color: 'var(--accent-pink)', marginTop: '3px', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* 3. Your Unique Characteristics */}
            <article className="glass-card profile-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <HeartHandshake
                  size={20}
                  style={{ color: 'var(--accent-lavender)' }}
                  aria-hidden="true"
                />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  3. Your Unique Characteristics
                </h3>
              </div>
              <ul className="profile-list">
                {archetype.characteristics.map((item) => (
                  <li key={item}>
                    <Sparkles
                      size={16}
                      style={{ color: 'var(--accent-lavender)', marginTop: '4px', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* 4. Your Communication Style */}
            <article className="glass-card profile-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <MessageSquare
                  size={20}
                  style={{ color: 'var(--accent-purple)' }}
                  aria-hidden="true"
                />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  4. Your Communication Style
                </h3>
              </div>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                {archetype.communicationStyle}
              </p>
            </article>

            {/* 5. Your Decision-Making Style */}
            <article className="glass-card profile-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <Scale size={20} style={{ color: 'var(--accent-pink)' }} aria-hidden="true" />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  5. Your Decision-Making Style
                </h3>
              </div>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                {archetype.decisionMaking}
              </p>
            </article>

            {/* 6. Your Growth Opportunities */}
            <article className="glass-card profile-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sprout size={20} style={{ color: 'var(--accent-lavender)' }} aria-hidden="true" />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  6. Your Growth Opportunities
                </h3>
              </div>
              <ul className="profile-list">
                {archetype.growthOpportunities.map((item) => (
                  <li key={item}>
                    <ArrowRight
                      size={16}
                      style={{ color: 'var(--accent-lavender)', marginTop: '4px', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* 7. Your Personal Development Tips */}
            <article className="glass-card profile-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Lightbulb size={20} style={{ color: 'var(--accent-pink)' }} aria-hidden="true" />
                <h3 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  7. Your Personal Development Tips
                </h3>
              </div>
              <ul className="profile-list">
                {archetype.developmentTips.map((item) => (
                  <li key={item}>
                    <Lightbulb
                      size={16}
                      style={{ color: 'var(--accent-pink)', marginTop: '4px', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        {/* Reflection disclaimer */}
        <p
          style={{
            marginTop: '34px',
            textAlign: 'center',
            fontSize: '0.86rem',
            color: 'var(--text-muted)',
          }}
        >
          Note: PERSONA is a self-reflection and entertainment experience. Results reflect your
          answers today and are not a clinical or diagnostic psychological evaluation.
        </p>
      </div>

      {/* Off-screen fixed-width export card for reliable cross-device PNG generation */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          pointerEvents: 'none',
          zIndex: -1,
        }}
      >
        <ResultCard ref={exportCardRef} result={result} />
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            className="toast-banner"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
          >
            {notification.type === 'error' ? (
              <AlertCircle size={18} style={{ color: '#FF3D9A', flexShrink: 0 }} />
            ) : (
              <Check size={18} style={{ color: '#C8A6FF', flexShrink: 0 }} />
            )}
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
