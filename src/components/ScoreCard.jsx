import React from 'react';
import { motion } from 'framer-motion';

export default function ScoreCard({ dimension, index = 0 }) {
  const [poleA, poleB] = dimension.poles;
  const winnerIsA = dimension.winner.key === poleA.key;

  return (
    <motion.article
      className="glass-card score-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <span
            style={{
              fontSize: '0.76rem',
              textTransform: 'uppercase',
              letterSpacing: '0.09em',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            {dimension.name}
          </span>
          <h3
            className="font-display"
            style={{ margin: '4px 0 0', fontSize: '1.3rem', color: 'var(--text-primary)' }}
          >
            {dimension.winner.label}{' '}
            <span style={{ color: 'var(--accent-pink)', fontSize: '1rem' }}>
              ({dimension.winner.percentage}%)
            </span>
          </h3>
        </div>

        <span
          style={{
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 600,
            background: dimension.isTie
              ? 'rgba(200, 166, 255, 0.14)'
              : 'rgba(255, 61, 154, 0.14)',
            border: dimension.isTie
              ? '1px solid rgba(200, 166, 255, 0.35)'
              : '1px solid rgba(255, 61, 154, 0.35)',
            color: dimension.isTie ? '#C8A6FF' : '#FF8CC5',
          }}
        >
          {dimension.isTie ? 'Balanced 50/50' : `${dimension.winner.code} Dominant`}
        </span>
      </div>

      {/* Dual-pole distribution bar */}
      <div
        style={{
          marginTop: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.84rem',
          fontWeight: 600,
        }}
      >
        <span style={{ color: winnerIsA ? 'var(--text-primary)' : 'var(--text-muted)' }}>
          {poleA.label} • {poleA.percentage}%
        </span>
        <span style={{ color: !winnerIsA ? 'var(--text-primary)' : 'var(--text-muted)' }}>
          {poleB.label} • {poleB.percentage}%
        </span>
      </div>

      <div className="score-bar-track" aria-hidden="true">
        <div
          className="score-bar-fill"
          style={{
            width: `${dimension.winner.percentage}%`,
            marginLeft: winnerIsA ? '0' : 'auto',
          }}
        />
      </div>

      <p style={{ margin: '8px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        {dimension.winner.summary}
      </p>
      {dimension.isTie && (
        <p style={{ margin: '6px 0 0', fontSize: '0.8rem', color: 'var(--accent-lavender)' }}>
          You scored evenly between {poleA.label} and {poleB.label}; your profile reflects a balanced
          blend anchored toward {dimension.winner.label}.
        </p>
      )}
    </motion.article>
  );
}
