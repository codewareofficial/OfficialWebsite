export default function AboutSection() {
  return (
    <section id="about" className="section-padding scroll-mt-24">
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-10 sm:px-10 md:px-14 md:py-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#00D4FF]/10 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 max-w-3xl">
            <p className="text-mono mb-4 text-xs tracking-[0.2em] text-[var(--accent-primary)]">{'// ABOUT CODEWARE'}</p>
            <h2 className="text-display mb-5 text-4xl text-white sm:text-5xl">
              Code. Collaborate. Innovate.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Codeware is a student-driven coding community at Yeshwantrao Chavan College of Engineering. It is dedicated to technical learning, collaboration, innovation, and building meaningful projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80">Technical learning</span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80">Collaboration</span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80">Meaningful projects</span>
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0 hidden select-none text-[18rem] font-bold leading-none text-white/[0.025] lg:block" aria-hidden="true">
            {'</>'}
          </div>
        </div>
      </div>
    </section>
  );
}

