'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/data/navigation';
import { SITE_CONFIG } from '@/lib/constants';
import { SOCIAL_LINKS } from '@/lib/data/socials';
import SocialIcon from './SocialIcon';
import { gsap } from '@/hooks/useGSAPAnimation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (menuRef.current && linksRef.current) {
        gsap.fromTo(menuRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
        gsap.fromTo(
          linksRef.current.children,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, stagger: 0.08, duration: 0.4, ease: 'power3.out', delay: 0.15 }
        );
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-[60] flex flex-col bg-[rgba(5,5,5,0.97)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between p-5 sm:p-6">
        <Link href="/" onClick={onClose} aria-label="Codeware Coding Club home">
          <Image src={SITE_CONFIG.logo} alt="Codeware Coding Club" width={64} height={64} className="h-14 w-14 object-contain" />
        </Link>
        <button type="button" onClick={onClose} className="p-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]" aria-label="Close menu">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav ref={linksRef} className="flex flex-1 flex-col items-center justify-center gap-6" aria-label="Mobile navigation links">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="text-3xl font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex justify-center gap-5 pb-10">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
            aria-label={'Codeware on ' + social.name}
          >
            <SocialIcon icon={social.icon} size={22} />
          </a>
        ))}
      </div>
    </div>
  );
}

