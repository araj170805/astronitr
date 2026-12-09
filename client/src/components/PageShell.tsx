'use client';

import { ReactNode } from 'react';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell relative min-h-screen">
      <main className="site-page-content relative z-10 pt-28 pb-20 px-4 sm:px-6">{children}</main>
    </div>
  );
}

export function PageTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="page-title text-center mb-14">
      <p className="page-title-eyebrow">
        {eyebrow}
      </p>
      <h1 className="font-display text-5xl sm:text-6xl" style={{ color: '#f8fafc' }}>
        {title}
      </h1>
    </header>
  );
}
