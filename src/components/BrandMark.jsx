import React from 'react';

export default function BrandMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="personaMarkGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3D9A" />
          <stop offset="55%" stopColor="#9B5CFF" />
          <stop offset="100%" stopColor="#C8A6FF" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="11"
        fill="#12121B"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
      />
      <path
        d="M20 7.5L31 16L27 30.5H13L9 16L20 7.5Z"
        stroke="url(#personaMarkGrad)"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="rgba(155,92,255,0.14)"
      />
      <path
        d="M20 7.5V30.5M9 16L20 19.5L31 16"
        stroke="url(#personaMarkGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <circle cx="20" cy="19.5" r="3" fill="#FF3D9A" />
    </svg>
  );
}
