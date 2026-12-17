import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_LINKS } from '@/lib/data/navigation';
import { SITE_CONFIG } from '@/lib/constants';
import { SOCIAL_LINKS } from '@/lib/data/socials';
import SocialIcon from './SocialIcon';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0C]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(212,100,59,0.12),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-size-[22px_22px]" />

      <div className="relative container-wide">
        <div className="flex flex-col gap-8 py-8 sm:flex-row sm:items-stretch sm:justify-between sm:gap-12 lg:gap-20">
          <div className="flex flex-col sm:min-w-[220px]">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Codeware Coding Club home">
              <Image src={SITE_CONFIG.logo} alt="Codeware Coding Club" width={72} height={72} className="h-16 w-16 object-contain" />
              <span className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-white">{SITE_CONFIG.name}</span>
                <span className="max-w-[210px] text-[10px] leading-relaxed tracking-wide text-[var(--text-secondary)]">
                  {SITE_CONFIG.institution}
                </span>
              </span>
            </Link>

            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={'Codeware on ' + social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[var(--text-muted)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <SocialIcon icon={social.icon} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 sm:gap-x-10 lg:gap-x-16">
            <div className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Teams</h2>
              <ul className="space-y-1">
                {FOOTER_LINKS.teams.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="group inline-flex text-xs text-[var(--text-muted)] transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Explore</h2>
              <ul className="space-y-1">
                {FOOTER_LINKS.quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="group inline-flex text-xs text-[var(--text-muted)] transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-2 sm:col-span-1">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Social</h2>
              <ul className="space-y-1">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <a href={social.url} target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--text-muted)] transition-colors hover:text-white">
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 py-4">
          <p className="text-center text-[10px] text-[var(--text-muted)] md:text-xs">
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}

