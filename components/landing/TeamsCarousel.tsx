'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { TEAMS } from '@/lib/data/teams';

export default function TeamsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const activeTeam = TEAMS[activeIndex];

  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((current) =>
      direction === 'next'
        ? (current + 1) % TEAMS.length
        : (current + TEAMS.length - 1) % TEAMS.length
    );
    window.setTimeout(() => setIsAnimating(false), 650);
  };

  return (
    <section
      id="technical-teams"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: activeTeam.color + '90', transition: 'background-color 650ms cubic-bezier(0.4,0,0.2,1)' }}
      aria-label="Codeware technical teams"
    >
      <div className="relative h-[100svh] min-h-[560px] w-full overflow-hidden sm:min-h-[680px]">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40" style={{ backgroundImage: 'url(\"data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noise%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noise)%27 opacity=%270.08%27/%3E%3C/svg%3E\")', backgroundSize: '200px 200px' }} />

        <div key={activeTeam.id} aria-hidden="true" className="team-carousel-keyword pointer-events-none absolute inset-x-0 top-[clamp(6.5rem,18vh,9rem)] z-[2] mx-auto w-full max-w-[94vw] px-3 text-center select-none text-[clamp(2.75rem,13vw,10rem)] font-black uppercase leading-[0.86] tracking-[-0.05em] break-words text-balance text-white/75" style={{ fontFamily: 'var(--font-display)' }}>
          {activeTeam.displayWord ?? activeTeam.name}
        </div>

        <p className="absolute left-4 top-6 z-20 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 sm:left-8">TEAMS</p>

        <div className="absolute inset-x-4 bottom-6 z-20 flex flex-col gap-5 sm:bottom-20 sm:left-24 sm:right-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[320px]">
            <p className="mb-2 text-base font-bold uppercase tracking-widest text-white/95 sm:mb-3 sm:text-[22px]">
              {activeTeam.name}
            </p>
            <p className="mb-4 text-xs leading-relaxed text-white/85 sm:mb-5 sm:text-sm">
              {activeTeam.description}
            </p>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
              Member details coming soon
            </p>
            <div className="flex gap-4">
              <button type="button" onClick={() => navigate('prev')} aria-label="Previous team" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white transition-all hover:scale-110 hover:bg-white/10 sm:h-16 sm:w-16">
                <ArrowLeft color="white" size={26} strokeWidth={2.25} />
              </button>
              <button type="button" onClick={() => navigate('next')} aria-label="Next team" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white transition-all hover:scale-110 hover:bg-white/10 sm:h-16 sm:w-16">
                <ArrowRight color="white" size={26} strokeWidth={2.25} />
              </button>
            </div>
          </div>

          <Link href="/team" className="ml-auto flex items-center text-2xl font-black uppercase tracking-tight text-white transition-opacity hover:opacity-80 sm:ml-0 sm:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>
            Discover It <ArrowRight className="ml-2 h-5 w-5 sm:h-8 sm:w-8" strokeWidth={2.25} />
          </Link>
        </div>
      </div>
    </section>
  );
}
