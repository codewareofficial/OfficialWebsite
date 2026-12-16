'use client';

import { useState } from 'react';
import faqs from '@/lib/data/faqs.json';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId((current) => current === id ? null : id);
  };

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <div className="mb-8 text-center sm:mb-12 md:mb-16">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>
            Got Questions?<br />
            We&apos;ve Got Answers
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 md:gap-5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={'cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 ' + (
                  isOpen
                    ? 'border-white/20 bg-[#111214]'
                    : 'border-white/5 bg-[#050505] hover:border-white/10 hover:bg-[#0A0A0C]'
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={'faq-answer-' + faq.id}
                  onClick={() => toggleFaq(faq.id)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left sm:gap-4 sm:p-5 md:p-6"
                >
                  <span className={'text-base font-medium ' + (isOpen ? 'text-white' : 'text-[#A1A6B4]')}>
                    {faq.question}
                  </span>
                  <span
                    className={'flex flex-shrink-0 items-center justify-center text-2xl font-light transition-colors ' + (isOpen ? 'text-white' : 'text-[#A1A6B4]')}
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <div
                  id={'faq-answer-' + faq.id}
                  aria-hidden={!isOpen}
                  className={'origin-top px-4 transition-all duration-300 ease-in-out sm:px-5 md:px-6 ' + (
                    isOpen ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 pb-0 opacity-0'
                  )}
                >
                  <p className="text-sm leading-relaxed text-[#8E939E]">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
