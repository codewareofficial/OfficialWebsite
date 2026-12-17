import type { Metadata } from 'next';
import { EVENTS } from '@/lib/data/events';
import EventCard from '@/components/events/EventCard';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Workshops, coding competitions, hackathons, and technical sessions organized by Codeware Coding Club.',
};

export default function EventsPage() {
  return (
    <main className="noise-overlay relative min-h-screen overflow-hidden bg-black pb-16 pt-28 text-white">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(\"/images/bg/bg_grunge_3_1779981313259.png\")',
            backgroundRepeat: 'repeat',
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[5] container-wide grid grid-cols-4">
        <div className="h-full w-full border-l border-zinc-900/50" />
        <div className="h-full w-full border-l border-zinc-900/50" />
        <div className="h-full w-full border-l border-zinc-900/50" />
        <div className="h-full w-full border-x border-zinc-900/50" />
      </div>

      <section className="relative z-10">
        <div className="container-wide">
          <div className="relative mb-12 max-w-4xl border-b-4 border-white pb-8">
            <div className="text-mono mb-3 flex items-center gap-3 text-xs font-bold tracking-[0.25em] text-[#51C4F9]">
              <span>{'// CODEWARE'}</span>
              <span className="h-[2px] w-6 bg-[#51C4F9]" />
              <span>EVENTS</span>
            </div>
            <h1 className="text-display mb-4 select-none font-black uppercase tracking-tight text-[#51C4F9]" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
              CLUB EVENTS
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
              Workshops, coding competitions, hackathons, and technical sessions organized by Codeware Coding Club.
            </p>
            <div className="absolute right-0 top-0 hidden h-8 w-8 select-none bg-[#51C4F9] md:block" />
          </div>

          {EVENTS.length > 0 ? (
            <div className="divide-y divide-zinc-900 border-y border-zinc-900">
              {EVENTS.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center sm:px-10">
              <p className="text-mono text-xs tracking-[0.2em] text-[#51C4F9]">{'// EVENTS'}</p>
              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">No upcoming events</h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
                Stay tuned for upcoming workshops, coding competitions, hackathons and technical sessions organized by Codeware Coding Club.
              </p>
            </div>
          )}

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t-2 border-[#51C4F9] pt-8 text-mono text-[10px] text-zinc-500 md:flex-row md:items-center">
            <span>{'// CODEWARE CODING CLUB'}</span>
            <span>Yeshwantrao Chavan College of Engineering (YCCE)</span>
          </div>
        </div>
      </section>
    </main>
  );
}
