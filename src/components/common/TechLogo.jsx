import React from 'react';

export default function TechLogo({ name, size = 'w-6 h-6' }) {
  const key = name.toLowerCase();

  // React Router
  if (key.includes('react router')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#18181B" />
        <circle cx="12" cy="7.5" r="2" fill="#f5f5f5" />
        <circle cx="7" cy="16.5" r="2" fill="#f5f5f5" />
        <circle cx="17" cy="16.5" r="2" fill="#f5f5f5" />
        <path
          d="M12 9.5v2.5l-5 2.5m5-2.5 5 2.5"
          stroke="#F26622"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // React
  if (key.includes('react')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="-11.5 -10.232 23 20.463">
        <circle cx="0" cy="0" r="2.1" fill="#00A6D6" />
        <g stroke="#00A6D6" strokeWidth="1.1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  // TypeScript
  if (key.includes('typescript')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#3178C6" />
        <text
          x="19.5"
          y="19"
          textAnchor="end"
          fill="#ffffff"
          fontSize="10"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          TS
        </text>
      </svg>
    );
  }

  // Tailwind CSS
  if (key.includes('tailwind')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="#0EA5E9">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    );
  }

  // Figma
  if (key.includes('figma')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#1E1E1E" />
        <path d="M9.5 11.5A2 2 0 0 1 9.5 7.5H12v4H9.5Z" fill="#F24E1E" />
        <path d="M12 7.5h2.5a2 2 0 0 1 0 4H12v-4Z" fill="#FF7262" />
        <path d="M9.5 15.5a2 2 0 0 1 0-4H12v4H9.5Z" fill="#A259FF" />
        <circle cx="14.2" cy="13.5" r="2" fill="#1ABCFE" />
        <path d="M9.5 19.5a2 2 0 0 1 0-4H12v2a2 2 0 0 1-2.5 2Z" fill="#0ACF83" />
      </svg>
    );
  }

  // Laravel
  if (key.includes('laravel')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <path
          d="M22.86 6.71c.1.18.14.37.14.57v5.09c0 .38-.2.74-.53.93l-4.29 2.48v4.96c0 .38-.2.74-.53.93l-4.89 2.83c-.11.06-.24.1-.36.12h-.2c-.12-.02-.25-.06-.36-.12L2.12 18.88a1.07 1.07 0 0 1-.53-.93V4.31c0-.2.05-.4.14-.57l.05-.07c.08-.12.19-.23.33-.31L7.02.52c.33-.19.74-.19 1.07 0l4.89 2.84c.14.08.25.19.33.31l.05.07c.1.18.14.37.14.57v8.73l3.69-2.14V7.28c0-.2.05-.4.14-.57l.05-.07c.08-.12.19-.23.33-.31l4.89-2.84c.33-.19.74-.19 1.07 0l.26.15c-.07.03-.14.07-.21.11z"
          fill="#FF2D20"
        />
        <path
          d="M7.55 1.82 3.3 4.28v12.8l4.25-2.46V1.82Zm4.88 12.8V4.28l-4.25-2.46v12.8l4.25 2.46Zm5.25 3.16-4.63-2.68-4.55 2.63 4.63 2.68 4.55-2.63Z"
          stroke="#FF2D20"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  // MySQL / SQL
  if (key.includes('mysql') || key === 'sql') {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="18" rx="3" fill="#00758F" />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fill="#f5f5f5"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          SQL
        </text>
      </svg>
    );
  }

  // PostgreSQL
  if (key.includes('postgresql')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <path
          d="M17.2 4.3c-1.7-1.1-3.9-1-5.2-.1-1.3-.9-3.5-1-5.2.1-2.5 1.6-2.9 5.5-1.5 8.5.9 1.9 2.3 3.2 3.9 3.6l.6 4.1c.1.7.7 1.2 1.4 1.2.8 0 1.4-.6 1.4-1.4v-3.7c.7-.1 1.4-.3 2-.7 2.2-1.3 3.5-4.4 3.4-7.4-.1-1.8-.8-3.3-1.8-4.1Z"
          fill="#336791"
          stroke="#1D3F5E"
          strokeWidth="1.1"
        />
        <circle cx="9.6" cy="8.5" r="0.9" fill="#f5f5f5" />
        <circle cx="14.4" cy="8.5" r="0.9" fill="#f5f5f5" />
      </svg>
    );
  }

  // Node.js
  if (key.includes('node.js')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Z" fill="#539E43" />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fill="#f5f5f5"
          fontSize="7"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    );
  }

  // Express
  if (key.includes('express')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="4"
          width="20"
          height="16"
          rx="2"
          fill="#1f1f1f"
          stroke="#a1a1aa"
          strokeWidth="1.2"
        />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fill="#f5f5f5"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="monospace"
        >
          ex
        </text>
      </svg>
    );
  }

  // JavaScript
  if (key.includes('javascript')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E" />
        <text
          x="17.5"
          y="19"
          textAnchor="end"
          fill="#0a0a0a"
          fontSize="10"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    );
  }

  // Stripe
  if (key.includes('stripe')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#635BFF" />
        <text
          x="12"
          y="16.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          S
        </text>
      </svg>
    );
  }

  // Chart.js
  if (key.includes('chart.js')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2Z" stroke="#FF6384" strokeWidth="1.5" fill="#18181b" />
        <path d="M7 15.5l3-4 3 2.5 4-5.5" stroke="#36A2EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Adobe After Effects
  if (key.includes('after effects')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#00005B" stroke="#9999FF" strokeWidth="1" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#9999FF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Ae
        </text>
      </svg>
    );
  }

  // Adobe Premiere Pro
  if (key.includes('premiere')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#00005B" stroke="#9999FF" strokeWidth="1" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#9999FF"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Pr
        </text>
      </svg>
    );
  }

  // Adobe Illustrator
  if (key.includes('illustrator')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#330000" stroke="#FF9A00" strokeWidth="1" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="#FF9A00"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Ai
        </text>
      </svg>
    );
  }

  // Blender
  if (key.includes('blender')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <circle cx="13" cy="13.5" r="6.5" stroke="#E87D0D" strokeWidth="2.2" />
        <circle cx="13" cy="13.5" r="2.2" fill="#265787" />
        <path d="M5.5 11.5l7-4.5M7 6.5l7.5 1" stroke="#E87D0D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // DaVinci Resolve
  if (key.includes('davinci')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="7.5" r="3.8" fill="#EF4444" fillOpacity="0.9" />
        <circle cx="8.2" cy="14.5" r="3.8" fill="#22C55E" fillOpacity="0.9" />
        <circle cx="15.8" cy="14.5" r="3.8" fill="#3B82F6" fillOpacity="0.9" />
      </svg>
    );
  }

  // Color Grading
  if (key.includes('color grading')) {
    return (
      <svg className={`${size} shrink-0`} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="3.2" stroke="#F26622" strokeWidth="1.8" />
        <circle cx="8.5" cy="15" r="3.2" stroke="#004D66" strokeWidth="1.8" />
        <circle cx="15.5" cy="15" r="3.2" stroke="#22C55E" strokeWidth="1.8" />
      </svg>
    );
  }

  // Motion Graphics / Compositing
  if (key.includes('motion') || key.includes('compositing')) {
    return (
      <svg className={`${size} shrink-0 text-brand-orange`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="4" y="4" width="10" height="10" rx="1" />
        <rect x="10" y="10" width="10" height="10" rx="1" />
      </svg>
    );
  }

  // System Design / Data Modeling / Requirements Analysis / Process Mapping
  if (
    key.includes('system design') ||
    key.includes('data modeling') ||
    key.includes('requirements') ||
    key.includes('process')
  ) {
    return (
      <svg className={`${size} shrink-0 text-brand-blue`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="4" width="7" height="5" rx="1" />
        <rect x="14" y="4" width="7" height="5" rx="1" />
        <rect x="8.5" y="15" width="7" height="5" rx="1" />
        <path d="M6.5 9v3h11V9M12 12v3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Auth / Security / TLS
  if (key.includes('auth') || key.includes('jwt') || key.includes('tls')) {
    return (
      <svg className={`${size} shrink-0 text-brand-orange`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="5" y="11" width="14" height="9" rx="1.5" />
        <path d="M8 11V7.5a4 4 0 0 1 8 0V11" strokeLinecap="round" />
      </svg>
    );
  }

  // Hosting / Cloud / Server / Sync / Backup / Pipeline
  if (key.includes('vps') || key.includes('server') || key.includes('backup') || key.includes('sync') || key.includes('pipeline')) {
    return (
      <svg className={`${size} shrink-0 text-brand-orange`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="4" width="18" height="6" rx="1" />
        <rect x="3" y="14" width="18" height="6" rx="1" />
        <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
        <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  // Default architectural code / system mark
  return (
    <svg className={`${size} shrink-0 text-brand-orange`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3m-5 2l2-10" />
    </svg>
  );
}
