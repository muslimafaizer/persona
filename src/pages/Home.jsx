import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  GitBranch,
  Lightbulb,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import Hero from '../components/Hero.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import { DIMENSIONS } from '../data/questions.js';
import { loadLatestResult } from '../utils/storage.js';

const DISCOVER_FEATURES = [
  {
    icon: UserCheck,
    title: 'Your Personality Type',
    description:
      'Discover your original four-dimension archetype, complete with a unique signature code and rich profile.',
  },
  {
    icon: Sparkles,
    title: 'Your Natural Strengths',
    description:
      'See the qualities that come effortlessly to you—and how you naturally bring value to teams and relationships.',
  },
  {
    icon: GitBranch,
    title: 'Your Decision-Making Style',
    description:
      'Understand whether heart-centered values or analytical logic lead when you weigh meaningful choices.',
  },
  {
    icon: TrendingUp,
    title: 'Your Growth Opportunities',
    description:
      'Uncover blind spots gently with practical, down-to-earth tips for balance and personal reflection.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Answer the Questions.',
    description:
      'Respond honestly to 16 everyday scenarios. There are no right or wrong choices—just pick what feels most natural.',
  },
  {
    step: '02',
    title: 'Discover Your Personality.',
    description:
      'Our deterministic scoring engine maps your preferences across four core dimensions into one of 16 original archetypes.',
  },
  {
    step: '03',
    title: 'Explore Your Results.',
    description:
      'Dive into your personalized dashboard, compare your dimension scores, share your profile, or download a PNG card.',
  },
];

export default function Home() {
  const location = useLocation();
  const [savedResult, setSavedResult] = useState(null);

  useEffect(() => {
    setSavedResult(loadLatestResult());
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [location.hash]);

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <Hero savedResult={savedResult} onExploreHowItWorks={scrollToHowItWorks} />

      {/* ABOUT PERSONA */}
      <section id="about" className="section-block">
        <div className="container">
          <motion.div
            className="glass-card about-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <span className="eyebrow">
                <Lightbulb size={14} aria-hidden="true" />
                About PERSONA
              </span>
              <h2 className="section-heading">Every Mind Has Its Own Story.</h2>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 16px' }}>
                No two people experience the world in quite the same way. Some draw spark from
                lively collaboration while others find clarity in quiet reflection. Some trust
                empathy and human resonance first; others lean on crisp analysis and structure.
              </p>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                PERSONA turns self-reflection into an intuitive, modern experience—exploring how you
                recharge, make decisions, navigate plans, and focus your attention—purely for
                curiosity, insight, and personal growth.
              </p>
            </div>

            <div className="dimension-pill-grid">
              {DIMENSIONS.map((dim) => (
                <div key={dim.id} className="dimension-mini-card">
                  <div
                    style={{
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--accent-pink)',
                      fontWeight: 700,
                      marginBottom: '6px',
                    }}
                  >
                    {dim.name}
                  </div>
                  <div
                    className="font-display"
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginBottom: '4px',
                    }}
                  >
                    {dim.poles[0].label} <span style={{ color: 'var(--text-muted)' }}>vs.</span>{' '}
                    {dim.poles[1].label}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {dim.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHAT YOU WILL DISCOVER */}
      <section id="discover" className="section-block">
        <div className="container">
          <span className="eyebrow">
            <Compass size={14} aria-hidden="true" />
            What You Will Discover
          </span>
          <h2 className="section-heading">Insights Built Around Your Mindset</h2>
          <p className="section-lead">
            Every result goes beyond a single word—giving you a clear, nuanced snapshot of how you
            think, connect, and grow.
          </p>

          <div className="features-grid">
            {DISCOVER_FEATURES.map((item, idx) => (
              <FeatureCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section-block">
        <div className="container">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            How It Works
          </span>
          <h2 className="section-heading">Three Simple Steps to Clarity</h2>
          <p className="section-lead">
            No sign-ups, no clutter, and no guesswork. Just 16 thoughtful questions and instant
            clarity.
          </p>

          <div className="steps-grid">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <motion.article
                key={item.step}
                className="glass-card glass-card-interactive step-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <span className="step-number">STEP {item.step}</span>
                <h3
                  className="font-display"
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    margin: '0 0 10px',
                    color: 'var(--text-primary)',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="section-block" style={{ paddingBottom: '96px' }}>
        <div className="container">
          <motion.div
            className="glass-card cta-banner"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Your Journey Awaits
            </span>
            <h2
              className="section-heading"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', margin: '18px auto 14px' }}
            >
              Ready to Meet Yourself?
            </h2>
            <p
              className="section-lead"
              style={{ margin: '0 auto 30px', textAlign: 'center', maxWidth: '540px' }}
            >
              Take three quiet minutes to explore your preferences and reveal your custom PERSONA
              archetype card.
            </p>
            <Link to="/quiz" className="btn btn-primary btn-lg">
              Start Your Discovery
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
