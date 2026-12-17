'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/data/navigation';
import { SITE_CONFIG } from '@/lib/constants';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={'fixed left-0 right-0 top-0 z-50 transition-all duration-500 ' + (
          scrolled
            ? 'border-b border-white/10 bg-[#050505]/95 shadow-lg backdrop-blur-xl'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
        )}
      >
        <div className="container-wide flex h-20 items-center justify-between md:h-24">
          <Link href="/" className="group flex items-center gap-3" aria-label="Codeware Coding Club home">
            <Image
              src={SITE_CONFIG.logo}
              alt="Codeware Coding Club"
              width={72}
              height={72}
              priority
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
            <span className="hidden text-sm font-medium uppercase tracking-widest text-white/80 sm:inline">
              Codeware Coding Club
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href === '/#about' && pathname === '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={'relative rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-300 ' + (
                    isActive ? 'text-[#00D4FF]' : 'text-white/70 hover:text-white'
                  )}
                >
                  {link.label}
                  {isActive && <span className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[var(--accent-primary)]" />}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex flex-col gap-[5px] p-2 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <span className="h-[2px] w-6 bg-white transition-all duration-300" />
            <span className="h-[2px] w-4 bg-[#00D4FF] transition-all duration-300" />
            <span className="h-[2px] w-6 bg-white transition-all duration-300" />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
