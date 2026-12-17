'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/hooks/useGSAPAnimation';
import SectionHeader from '@/components/ui/SectionHeader';
import { EVENTS } from '@/lib/data/events';

export default function RecentEvents() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      '.recent-events-empty',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-padding bg-black text-white">
      <div className="container-wide">
        <SectionHeader
          title="Events"
          subtitle="Workshops, coding competitions, hackathons, and technical sessions."
          accent="primary"
        />
        <div className="recent-events-empty mt-8 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center sm:px-10">
          {EVENTS.length > 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">See the upcoming event schedule on the Events page.</p>
          ) : (
            <>
              <h3 className="text-xl font-semibold text-white">No upcoming events</h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                Stay tuned for workshops, coding competitions, hackathons, and technical sessions organized by Codeware Coding Club.
              </p>
            </>
          )}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/events" className="btn-secondary">Visit Events</Link>
        </div>
      </div>
    </section>
  );
}
