'use client';

import { useState, useEffect } from 'react';
import { SpiderCursor } from '@/components/ui/spider-cursor';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const duration = 2500;
    const intervalTime = 30;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = window.setInterval(() => {
      setProgress((previous) => {
        if (previous + increment >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return previous + increment;
      });
    }, intervalTime);

    return () => {
      window.clearInterval(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  useEffect(() => {
    if (progress !== 100) return;
    const fadeTimer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => window.clearTimeout(fadeTimer);
  }, [progress]);

  useEffect(() => {
    if (!isLoaded) return;
    const unmountTimer = window.setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = 'auto';
    }, 800);

    return () => window.clearTimeout(unmountTimer);
  }, [isLoaded]);

  if (!isVisible) return null;

  return (
    <div className={'fixed inset-0 z-[9999] flex flex-col bg-black text-white transition-opacity duration-800 ' + (isLoaded ? 'pointer-events-none opacity-0' : 'opacity-100')}>
      <div className="absolute inset-0 z-0">
        <SpiderCursor />
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center" aria-hidden="true" />

      <div className="pointer-events-none relative z-10 flex items-end justify-end p-8 md:p-12">
        <div className="flex items-baseline font-bold tracking-tighter text-primary">
          <span className="text-6xl md:text-8xl">{Math.round(progress)}</span>
          <span className="ml-1 text-2xl md:ml-2 md:text-4xl">%</span>
        </div>
      </div>
    </div>
  );
}
