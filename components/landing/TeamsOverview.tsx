'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/hooks/useGSAPAnimation';
import SectionHeader from '@/components/ui/SectionHeader';
import { TEAMS } from '@/lib/data/teams';

export default function TeamsOverview() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      '.team-card',
      { opacity: 0, y: 40, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="container-wide">
        <SectionHeader
          title="Technical Teams"
          subtitle="Explore areas of technology and problem-solving."
          accent="primary"
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TEAMS.map((team) => (
            <Link
              key={team.id}
              href={'/team#' + team.slug}
              className="team-card group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-6 transition-all duration-500 hover:-translate-y-1"
              style={{ opacity: 0 }}
            >
              <div className="absolute left-0 right-0 top-0 h-[3px]" style={{ background: team.color }} />
              <span aria-hidden="true" className="mb-4 block text-4xl">{team.icon}</span>
              <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
                {team.name}
              </h3>
              <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {team.description}
              </p>
              <span className="text-xs text-[var(--text-muted)]">
                {team.leader || team.members.length > 0 ? 'Member profiles available' : 'Member details coming soon'}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/team" className="btn-secondary">Meet All Teams</Link>
        </div>
      </div>
    </section>
  );
}
