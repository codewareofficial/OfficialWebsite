import React from 'react';
import LoadingScreen from '@/components/landing/LoadingScreen';
import SentinelHero from '@/components/landing/SentinelHero';
import StoryScrollDemo from '@/components/landing/StoryScrollDemo';
import TeamsCarousel from '@/components/landing/TeamsCarousel';
import AboutSection from '@/components/landing/AboutSection';
import BentoGrid from '@/components/landing/BentoGrid';
import RecentEvents from '@/components/landing/RecentEvents';
import FaqSection from '@/components/landing/FaqSection';
import PeopleSections from '@/components/landing/PeopleSections';
import GetInTouch from '@/components/landing/GetInTouch';

function SectionWrapper({ children, textureUrl }: { children: React.ReactNode; textureUrl: string }) {
  return (
    <div className="relative w-full">
      {children}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-40 mix-blend-overlay"
        style={{ backgroundImage: 'url(' + textureUrl + ')', backgroundRepeat: 'repeat' }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <LoadingScreen />
      <SentinelHero />
      <hr className="section-divider" />
      <StoryScrollDemo />
      <hr className="w-full border-t-2 border-white" />
      <SectionWrapper textureUrl="/images/bg/bg_grunge_3_1779981313259.png">
        <TeamsCarousel />
      </SectionWrapper>
      <hr className="w-full border-t-2 border-white" />
      <AboutSection />
      <hr className="section-divider" />
      <SectionWrapper textureUrl="/images/bg/bg_grunge_5_1779981354268.png">
        <BentoGrid />
      </SectionWrapper>
      <hr className="section-divider" />
      <PeopleSections />
      <hr className="section-divider" />
      <RecentEvents />
      <hr className="section-divider" />
      <FaqSection />
      <GetInTouch />
    </main>
  );
}
