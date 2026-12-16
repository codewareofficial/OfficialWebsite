'use client';

import FlowArt, { FlowSection } from '@/components/ui/story-scroll';

const STORY_PANELS = [
  {
    id: 'who-we-are',
    label: '01 — Who we are',
    ariaLabel: 'Who we are: Code without limits',
    title: ['Code', 'Without', 'Limits'],
    background: '#D4643B',
    foreground: '#fff',
  },
  {
    id: 'the-mission',
    label: '02 — The mission',
    ariaLabel: 'The mission: Learn, build, share',
    title: ['Learn', 'Build', 'Share'],
    background: '#050505',
    foreground: '#fff',
  },
  {
    id: 'what-we-do',
    label: '03 — What we do',
    ariaLabel: 'What we do: Code, hack, ship',
    title: ['Code.', 'Hack.', 'Ship.'],
    background: '#D9A84E',
    foreground: '#050505',
  },
  {
    id: 'why-join-us',
    label: '04 — Why join us',
    ariaLabel: 'Why join us: Future proof skills',
    title: ['Future', 'Proof', 'Skills'],
    background: '#00D4FF',
    foreground: '#050505',
  },
  {
    id: 'join-us',
    label: '05 — Join us',
    ariaLabel: 'Join us: Ready to begin?',
    title: ['Ready', 'To', 'Begin?'],
    background: '#050505',
    foreground: '#fff',
  },
] as const;

export default function StoryScrollDemo() {
  return (
    <FlowArt aria-label="Codeware introduction">
      {STORY_PANELS.map((panel) => (
        <FlowSection
          key={panel.id}
          aria-label={panel.ariaLabel}
          style={{ backgroundColor: panel.background, color: panel.foreground }}
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs">
            {panel.label}
          </p>
          <h2 className="max-w-[94vw] select-none text-[clamp(3rem,min(12vw,24vh),12rem)] font-black uppercase leading-[0.82] tracking-[-0.045em] text-balance" style={{ fontFamily: 'var(--font-display)' }}>
            {panel.title.map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </h2>
        </FlowSection>
      ))}
    </FlowArt>
  );
}
