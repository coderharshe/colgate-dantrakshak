'use client';

import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  ready: boolean;
}

export function Preloader({ ready }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const minTimer = setTimeout(() => {
      if (ready) {
        setFading(true);
        setTimeout(() => setVisible(false), 550);
      }
    }, 650);

    // Fallback safety so loader never blocks user indefinitely
    const maxTimer = setTimeout(() => {
      setFading(true);
      setTimeout(() => setVisible(false), 550);
    }, 2400);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [ready]);

  if (!visible) return null;

  return (
    <div
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#E11D2E] text-white transition-opacity duration-500 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="rounded-3xl bg-white px-8 py-4 shadow-2xl">
          <span className="font-serif text-4xl font-bold italic tracking-tight text-[#E11D2E] sm:text-5xl">
            Colgate
          </span>
        </div>
        <p className="mt-5 text-xs font-semibold tracking-[0.28em] text-red-100 uppercase">
          Super Rakshak • Entering Sharma Kirana Store
        </p>
        <div className="mt-4 h-1 w-44 overflow-hidden rounded-full bg-white/25">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
}
