import React from 'react';

export default function ProgressBar({ currentStep, totalSteps, answeredCount }) {
  const safeTotal = totalSteps > 0 ? totalSteps : 1;
  const percent = Math.round((answeredCount / safeTotal) * 100);

  return (
    <div className="glass-card progress-card" role="region" aria-label="Quiz progress">
      <div className="progress-header">
        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
          Question {currentStep} of {totalSteps}
        </span>
        <span
          className="font-display"
          style={{ fontWeight: 700, color: 'var(--accent-lavender)' }}
        >
          {percent}% Completed
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`Quiz completion: ${percent}%`}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
