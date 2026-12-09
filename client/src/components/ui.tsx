'use client';

import type { CSSProperties, ReactNode } from 'react';

export const neonButton = (primary = true): CSSProperties => ({
  background: primary ? 'linear-gradient(105deg, #8ee8ff, #9b8cff)' : 'rgba(12,20,38,0.56)',
  border: primary ? '1px solid rgba(190,225,255,0.34)' : '1px solid rgba(159,184,224,0.2)',
  color: primary ? '#07101f' : '#e9efff',
  fontWeight: 600,
  letterSpacing: '0.025em',
  boxShadow: primary ? '0 12px 32px -18px rgba(101,217,255,0.9), inset 0 1px 0 rgba(255,255,255,0.48)' : 'none',
});

export function Spinner({ label }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center justify-center gap-4 py-20">
      <div
        aria-hidden="true"
        className="w-9 h-9 rounded-full animate-spin"
        style={{ border: '1px solid rgba(159,184,224,0.18)', borderTopColor: '#65d9ff', boxShadow: '0 0 20px rgba(101,217,255,0.1)' }}
      />
      {label && (
        <p className="text-xs tracking-[0.25em] uppercase"         style={{ color: '#9aa8c3' }}>
          {label}
        </p>
      )}
    </div>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="ui-section-heading text-center mb-14">
      <p className="page-title-eyebrow">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mt-5" style={{ color: '#f0f4ff' }}>
        {title}
      </h2>
      <span className="ui-section-rule" aria-hidden />
    </div>
  );
}

export const glassCard: CSSProperties = {
  background: 'linear-gradient(145deg, rgba(18,29,52,0.84), rgba(8,14,28,0.76))',
  border: '1px solid rgba(159,184,224,0.15)',
  backdropFilter: 'blur(16px)',
  borderRadius: '1.25rem',
};

export const inputStyle: CSSProperties = {
  background: 'rgba(5,10,22,0.72)',
  border: '1px solid rgba(159,184,224,0.2)',
  color: '#f0f4ff',
};

export function Alert({ kind, children }: { kind: 'error' | 'success'; children: ReactNode }) {
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className="rounded-xl px-4 py-3 text-sm"
      style={{
        border: `1px solid ${kind === 'error' ? 'rgba(255,130,150,0.34)' : 'rgba(101,217,255,0.3)'}`,
        background: kind === 'error' ? 'rgba(255,90,116,0.08)' : 'rgba(101,217,255,0.07)',
        color: kind === 'error' ? '#ffb8c2' : '#b9edff',
      }}
    >
      {children}
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div role="status" className="text-center py-16 rounded-2xl" style={{ ...glassCard, borderStyle: 'dashed' }}>
      <p className="tracking-[0.2em] uppercase text-xs"       style={{ color: '#9aa8c3' }}>
        {message}
      </p>
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-block text-[11px] font-medium tracking-[0.1em] uppercase rounded-full px-3 py-1"
      style={{
        border: '1px solid rgba(255,255,255,0.12)',
        color: '#94a3b8',
        background: 'rgba(255,255,255,0.03)',
      }}
    >
      {children}
    </span>
  );
}
