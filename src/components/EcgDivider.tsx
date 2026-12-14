import React from 'react';

interface EcgDividerProps {
  label: string;
}

export default function EcgDivider({ label }: EcgDividerProps) {
  return (
    <div
      className="relative w-full bg-brand-green-600 dark:bg-brand-green-700 py-2.5 overflow-hidden select-none"
      aria-label={label}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-3 sm:gap-5">
        <svg
          className="hidden sm:block flex-1 h-6 text-white/85"
          viewBox="0 0 300 28"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 14 H110 L120 14 L126 4 L133 24 L139 9 L144 17 L149 14 H300"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-ecg"
          />
        </svg>

        <div className="shrink-0 bg-navy-900 border border-white/25 text-white px-5 sm:px-7 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] shadow-sm whitespace-nowrap">
          {label}
        </div>

        <svg
          className="hidden sm:block flex-1 h-6 text-white/85"
          viewBox="0 0 300 28"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 14 H150 L156 17 L162 9 L168 24 L175 4 L181 14 H300"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-ecg"
          />
        </svg>
      </div>
    </div>
  );
}
