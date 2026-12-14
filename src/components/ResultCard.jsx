import React, { forwardRef } from 'react';
import BrandMark from './BrandMark.jsx';

/**
 * Dedicated, clean, export-ready result card rendered off-screen for PNG capture.
 * Contains zero navigation controls, download buttons, or external image dependencies.
 */
const ResultCard = forwardRef(function ResultCard({ result }, ref) {
  if (!result || !result.archetype) return null;

  const { archetype, dimensions } = result;

  return (
    <div
      ref={ref}
      style={{
        width: '900px',
        padding: '48px',
        backgroundColor: '#09090F',
        backgroundImage:
          'radial-gradient(circle at 12% 14%, rgba(255, 61, 154, 0.24), transparent 44%), radial-gradient(circle at 88% 84%, rgba(155, 92, 255, 0.26), transparent 46%)',
        color: '#FFFFFF',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        boxSizing: 'border-box',
        borderRadius: '28px',
        border: '1px solid rgba(255, 255, 255, 0.14)',
      }}
    >
      {/* Card Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '26px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <BrandMark size={38} />
          <div>
            <div
              style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                fontWeight: 700,
                fontSize: '20px',
                letterSpacing: '0.1em',
                color: '#FFFFFF',
              }}
            >
              PERSONA
            </div>
            <div style={{ fontSize: '12px', color: '#A1A1B5' }}>Discover the You Within.</div>
          </div>
        </div>

        <div
          style={{
            padding: '8px 16px',
            borderRadius: '999px',
            backgroundColor: 'rgba(255, 61, 154, 0.16)',
            border: '1px solid rgba(255, 61, 154, 0.45)',
            color: '#FF9AD0',
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontWeight: 700,
            fontSize: '14px',
            letterSpacing: '0.1em',
          }}
        >
          {archetype.code}
        </div>
      </div>

      {/* Archetype Title */}
      <div style={{ marginTop: '30px' }}>
        <div
          style={{
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#C8A6FF',
            marginBottom: '10px',
          }}
        >
          Personality Archetype Revealed
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: '42px',
            fontWeight: 700,
            lineHeight: 1.12,
            margin: '0 0 10px',
            color: '#FFFFFF',
          }}
        >
          {archetype.name}
        </h2>
        <div
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: '#FF7EC0',
            marginBottom: '16px',
          }}
        >
          {archetype.tagline}
        </div>
        <p
          style={{
            margin: 0,
            fontSize: '16px',
            lineHeight: 1.6,
            color: '#D2D2E2',
            maxWidth: '780px',
          }}
        >
          {archetype.summary}
        </p>
      </div>

      {/* Four Dimensions Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px',
          marginTop: '32px',
        }}
      >
        {dimensions.map((dim) => (
          <div
            key={dim.id}
            style={{
              padding: '18px 20px',
              borderRadius: '18px',
              backgroundColor: 'rgba(18, 18, 27, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '10px',
              }}
            >
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#A1A1B5',
                }}
              >
                {dim.name}
              </span>
              <span
                style={{
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {dim.winner.label} • {dim.winner.percentage}%
              </span>
            </div>

            <div
              style={{
                width: '100%',
                height: '8px',
                borderRadius: '999px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${dim.winner.percentage}%`,
                  height: '100%',
                  borderRadius: '999px',
                  backgroundImage: 'linear-gradient(90deg, #FF3D9A 0%, #9B5CFF 100%)',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div
        style={{
          marginTop: '28px',
          paddingTop: '18px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '12px',
          color: '#76768C',
        }}
      >
        <span>For entertainment &amp; self-reflection • Non-diagnostic profile</span>
        <span>PERSONA 2026</span>
      </div>
    </div>
  );
});

export default ResultCard;
