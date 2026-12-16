import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/data/socials';
import SocialIcon from '@/components/layout/SocialIcon';

export default function GetInTouch() {
  return (
    <section id="contact" className="section-padding scroll-mt-24">
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0C] px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[var(--accent-primary)]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-[var(--accent-coral)]/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
            <div className="max-w-2xl">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-primary)]">
                Let&apos;s connect
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>
                Get in Touch
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Have a question, an idea, or want to build with Codeware? Reach out through one of our official channels.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/40 hover:bg-[var(--accent-primary)]/10"
                >
                  <SocialIcon icon={social.icon} size={17} />
                  <span>{social.name}</span>
                  <ArrowUpRight aria-hidden="true" size={15} className="text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
