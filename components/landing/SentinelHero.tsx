'use client';

import React from 'react';
import Link from 'next/link';
import { SpiderCursor } from '@/components/ui/spider-cursor';

export default function SentinelHero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-hero-bg">
      <div className="absolute inset-0 z-0">
        <SpiderCursor color="#00D4FF" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/30" />

      <div className="pointer-events-none relative z-10 w-full max-w-full px-6 pb-10 pt-36 sm:max-w-md sm:px-6 sm:pb-10 sm:pt-32 md:px-10 lg:max-w-2xl">
        <p className="animate-fade-up mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary opacity-0" style={{ animationDelay: '0.1s' }}>
          Yeshwantrao Chavan College of Engineering
        </p>
        <h1
          className="animate-fade-up mb-3 text-[3.8rem] font-bold uppercase leading-[1.05] tracking-[-0.05em] text-foreground opacity-0 sm:text-6xl lg:text-[clamp(3rem,8vw,6rem)]"
          style={{ animationDelay: '0.2s' }}
        >
          CODE<span className="text-primary">WARE</span>
        </h1>

        <p className="animate-fade-up mb-4 text-2xl font-light text-foreground opacity-0 sm:text-3xl lg:text-[clamp(1.125rem,2.5vw,1.875rem)]" style={{ animationDelay: '0.4s' }}>
          Code. Collaborate. Innovate.
        </p>
        <p className="animate-fade-up mb-6 text-lg font-light text-muted-foreground opacity-0 sm:text-xl lg:mb-8 lg:text-[clamp(0.875rem,1.5vw,1.25rem)]" style={{ animationDelay: '0.55s' }}>
          Codeware is a student-driven coding community at YCCE, dedicated to technical learning, collaboration, innovation, and building meaningful projects.
        </p>

        <div className="animate-fade-up pointer-events-auto flex flex-wrap gap-3 font-bold opacity-0" style={{ animationDelay: '0.7s' }}>
          <Link href="/events" className="flex items-center justify-center rounded-sm bg-[#00D4FF] px-8 py-4 text-base font-bold text-[#050505] no-underline transition-all hover:bg-[#00B8E6] active:scale-[0.97] md:text-sm">
            Explore Events
          </Link>
          <Link href="/team" className="flex items-center justify-center rounded-sm bg-white px-8 py-4 text-base font-bold text-[#050505] no-underline transition-all hover:bg-neutral-200 active:scale-[0.97] md:text-sm">
            Explore Teams
          </Link>
        </div>

        <p className="animate-fade-up mt-6 text-sm font-light text-muted-foreground/80 opacity-0 md:text-xs" style={{ animationDelay: '0.85s' }}>
          A student-driven coding community at YCCE
        </p>
      </div>
    </section>
  );
}
