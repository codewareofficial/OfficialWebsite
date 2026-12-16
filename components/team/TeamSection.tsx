'use client';

import React, { useRef } from 'react';
import type { Team } from '@/lib/types';
import MemberCard from './MemberCard';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/hooks/useGSAPAnimation';

export default function TeamSection({ team }: { team: Team }) {
  const sectionRef = useRef<HTMLElement>(null);
  const hasProfiles = Boolean(team.leader || team.members.length > 0);

  useGSAP(() => {
    const cards = sectionRef.current?.querySelectorAll('.member-card');
    if (!cards?.length) return;

    gsap.from(cards, {
      opacity: 0,
      y: 30,
      stagger: 0.08,
      duration: 0.5,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id={team.slug} className="py-16 scroll-mt-24 flex flex-col items-center">
      <div className="flex flex-col items-center text-center mb-10 w-full">
        <div className="flex items-center justify-center gap-3.5 mb-2">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-full border"
            style={{ color: team.color, borderColor: team.color + '66', background: team.color + '12' }}
          >
            {team.icon}
          </span>
          <h2 className="text-heading text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
            {team.name}
          </h2>
        </div>
        <p className="text-body max-w-2xl mx-auto">{team.description}</p>
        <div className="w-16 h-1 mt-4 rounded-full" style={{ backgroundColor: team.color }} />
      </div>

      {team.leader && (
        <div className="mb-12 flex w-full flex-col items-center">
          <h3 className="text-mono text-xs mb-6 tracking-[0.2em] text-[var(--text-accent)] text-center">
            {'// TEAM LEAD'}
          </h3>
          <div className="member-card w-full max-w-[325px]">
            <MemberCard member={team.leader} teamColor={team.color} teamName={team.name} />
          </div>
        </div>
      )}

      {team.members.length > 0 ? (
        <div className="flex flex-col items-center w-full">
          <h3 className="text-mono text-xs mb-6 tracking-[0.2em] text-[var(--text-accent)] text-center">
            {'// MEMBERS'}
          </h3>
          <div className="grid grid-cols-2 gap-3 w-full sm:flex sm:flex-wrap sm:justify-center sm:gap-6">
            {team.members.map((member) => (
              <div key={member.id} className="member-card w-full sm:w-[calc(50%-12px)] md:w-[calc(33.33%-16px)] lg:w-[calc(25%-18px)] max-w-[325px]">
                <MemberCard member={member} teamColor={team.color} teamName={team.name} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        !hasProfiles && (
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center sm:px-10">
            <p className="text-mono text-xs tracking-[0.2em] text-[var(--accent-primary)]">{'// MEMBER PROFILES'}</p>
            <p className="mt-3 text-lg font-medium text-[var(--text-primary)]">Member details coming soon.</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              Confirmed names, roles, photographs, and links will be added here.
            </p>
          </div>
        )
      )}
    </section>
  );
}
