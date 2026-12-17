import type { NavLink } from '@/lib/types';
import { TEAMS } from '@/lib/data/teams';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Team', href: '/team' },
  { label: 'Events', href: '/events' },
  { label: 'Blog', href: '/blog' },
  { label: 'Get in touch', href: '/#contact' },
];

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'About Us', href: '/#about' },
    { label: 'Our Team', href: '/team' },
    { label: 'Events', href: '/events' },
    { label: 'Blog', href: '/blog' },
    { label: 'Get in touch', href: '/#contact' },
  ],
  teams: TEAMS.map((team) => ({
    label: team.name,
    href: '/team#' + team.slug,
  })),
} as const;
