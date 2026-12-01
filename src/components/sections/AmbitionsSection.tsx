import React from 'react';
import { useContent } from '../../lib/contentStore';
import { pickText } from '../../lib/utils';
import { Reveal } from '../Reveal';

export const AmbitionsSection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { ambitions } = content;
  const paragraphs = ambitions.paragraphs[lang] || ambitions.paragraphs.fr;

  return (
    <section
      id="ambitions"
      className="bg-[#F5F5F7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <p className="text-[13px] font-medium tracking-[0.01em] text-[#86868B]">
            {ui.sections.ambitions.kicker}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl">
            {pickText(ambitions.title, lang) || ui.sections.ambitions.title}
          </h2>
        </Reveal>

        <Reveal delayMs={80} className="mt-10">
          <div className="space-y-6 border-t border-[#D2D2D7] pt-10 text-[16px] leading-[1.78] text-[#1D1D1F]/90 sm:text-[18px] sm:leading-[1.8]">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
