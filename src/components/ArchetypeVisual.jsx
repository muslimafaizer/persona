import React from 'react';

/**
 * Renders a dynamic geometric diamond/radar SVG composition built directly from
 * the user's four dimension preference percentages.
 */
export default function ArchetypeVisual({ dimensions = [], code = '' }) {
  const getRatio = (idx) => {
    const dim = dimensions[idx];
    if (!dim) return 0.7;
    // Scale 50%..100% into 0.55..0.96 radius so shape stays balanced and expressive
    return 0.35 + (dim.winner.percentage / 100) * 0.62;
  };

  const cx = 140;
  const cy = 140;
  const maxR = 96;

  const topR = maxR * getRatio(0);
  const rightR = maxR * getRatio(1);
  const bottomR = maxR * getRatio(2);
  const leftR = maxR * getRatio(3);

  const pTop = `${cx},${cy - topR}`;
  const pRight = `${cx + rightR},${cy}`;
  const pBottom = `${cx},${cy + bottomR}`;
  const pLeft = `${cx - leftR},${cy}`;

  const labels = [
    dimensions[0]?.winner?.label || 'Energy',
    dimensions[1]?.winner?.label || 'Decision',
    dimensions[2]?.winner?.label || 'Approach',
    dimensions[3]?.winner?.label || 'Attention',
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px',
        borderRadius: '20px',
        background: 'rgba(9, 9, 15, 0.56)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <svg
        width="280"
        height="280"
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Personality composition diagram for ${code}`}
      >
        <defs>
          <linearGradient id="radarPolyGrad" x1="40" y1="40" x2="240" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3D9A" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#9B5CFF" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient id="radarStrokeGrad" x1="40" y1="40" x2="240" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF3D9A" />
            <stop offset="100%" stopColor="#C8A6FF" />
          </linearGradient>
        </defs>

        {/* Concentric rings */}
        {[0.35, 0.65, 0.95].map((scale) => (
          <polygon
            key={scale}
            points={`${cx},${cy - maxR * scale} ${cx + maxR * scale},${cy} ${cx},${cy + maxR * scale} ${cx - maxR * scale},${cy}`}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            fill="none"
          />
        ))}

        {/* Axes */}
        <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Calculated personality polygon */}
        <polygon
          points={`${pTop} ${pRight} ${pBottom} ${pLeft}`}
          fill="url(#radarPolyGrad)"
          stroke="url(#radarStrokeGrad)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Vertex dots */}
        <circle cx={cx} cy={cy - topR} r="5" fill="#FF3D9A" />
        <circle cx={cx + rightR} cy={cy} r="5" fill="#C8A6FF" />
        <circle cx={cx} cy={cy + bottomR} r="5" fill="#9B5CFF" />
        <circle cx={cx - leftR} cy={cy} r="5" fill="#FF3D9A" />

        {/* Axis Labels */}
        <text x={cx} y="24" textAnchor="middle" fill="#C8A6FF" fontSize="11" fontWeight="600">
          {labels[0].toUpperCase()}
        </text>
        <text x="256" y={cy + 4} textAnchor="end" fill="#C8A6FF" fontSize="11" fontWeight="600">
          {labels[1].toUpperCase()}
        </text>
        <text x={cx} y="264" textAnchor="middle" fill="#C8A6FF" fontSize="11" fontWeight="600">
          {labels[2].toUpperCase()}
        </text>
        <text x="24" y={cy + 4} textAnchor="start" fill="#C8A6FF" fontSize="11" fontWeight="600">
          {labels[3].toUpperCase()}
        </text>
      </svg>

      <div
        style={{
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          marginTop: '4px',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        Trait Composition • {code}
      </div>
    </div>
  );
}
