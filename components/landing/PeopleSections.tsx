import { CORE_TEAM, LEADERSHIP } from '@/lib/data/people';

function PeopleCards({ people }: { people: typeof CORE_TEAM }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {people.map((person) => (
        <article
          key={person.id}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{person.role}</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">{person.name}</h3>
          {person.department && <p className="mt-2 text-sm text-white/60">{person.department}</p>}
        </article>
      ))}
    </div>
  );
}

function PeopleEmptyState({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-transparent p-7 sm:p-10">
      <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-16 select-none font-display text-[9rem] font-black leading-none text-white/[0.025] sm:text-[13rem]">
        CW
      </span>
      <div className="relative max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{label}</p>
        <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">{title}</h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">{description}</p>
      </div>
    </div>
  );
}

export default function PeopleSections() {
  return (
    <div className="bg-[#080a0d] text-white">
      <section id="core-team" className="section-padding">
        <div className="container-wide">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Codeware · YCCE</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-primary sm:text-5xl">Core Team</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              Meet the students who help build and support the Codeware community.
            </p>
          </div>
          {CORE_TEAM.length > 0 ? (
            <PeopleCards people={CORE_TEAM} />
          ) : (
            <PeopleEmptyState
              label="Student community"
              title="Core team profiles are being prepared."
              description="Current Codeware member names and roles will appear here once the roster is confirmed."
            />
          )}
        </div>
      </section>

      <section id="leadership" className="section-padding border-t border-white/10 bg-black/40">
        <div className="container-wide">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Guidance · Collaboration · Learning</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
              Our <span className="gradient-text-primary">Leadership</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              The people who guide Codeware at YCCE.
            </p>
          </div>
          {LEADERSHIP.length > 0 ? (
            <PeopleCards people={LEADERSHIP} />
          ) : (
            <PeopleEmptyState
              label="Faculty and club guidance"
              title="Leadership details are coming soon."
              description="Confirmed faculty and club leadership information will be shared here."
            />
          )}
        </div>
      </section>
    </div>
  );
}
