import React from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { useContent } from '../../lib/contentStore';
import { calculateAge, interpolateAge, resolveAssetUrl } from '../../lib/utils';
import { ResilientImage } from '../ResilientImage';

export const HeroSection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { profile } = content;
  const age = calculateAge(profile.birthDate);
  const paragraphs = profile.intro[lang] || profile.intro.fr;
  const hasCv = Boolean(profile.cvUrl && profile.cvUrl.trim().length > 0);

  return (
    <section
      id="top"
      className="bg-[#FFFFFF] pt-10 pb-20 sm:pt-16 sm:pb-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Central vertical-proportioned portrait with subtle rounded corners */}
          <div className="w-[240px] sm:w-[296px] md:w-[320px] aspect-[4/4.45] overflow-hidden rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/50 shadow-[0_12px_36px_rgba(0,0,0,0.06)]">
            <ResilientImage
              src={profile.portraitPro}
              alt={profile.fullName}
              eager
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Primary identity: First name only, no slogan underneath */}
          <h1 className="mt-9 text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#1D1D1F] sm:mt-11 sm:text-[3.75rem]">
            {profile.firstName}
          </h1>

          {/* Personal introduction */}
          <div className="mt-8 max-w-[64ch] space-y-5 text-left text-[15.5px] leading-[1.7] text-[#1D1D1F]/90 sm:mt-10 sm:text-[17px] sm:leading-[1.72]">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{interpolateAge(paragraph, age)}</p>
            ))}
          </div>

          {/* Single CV button — rendered strictly when PDF is configured */}
          {hasCv && (
            <div className="mt-10">
              <a
                href={resolveAssetUrl(profile.cvUrl)}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#080808] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>{ui.hero.downloadCv}</span>
              </a>
            </div>
          )}

          {/* Discreet invitation to continue scrolling */}
          <a
            href="#mon-histoire"
            className="mt-12 inline-flex min-h-[44px] items-center gap-2 text-[13px] font-medium text-[#86868B] transition-colors duration-200 hover:text-[#1D1D1F] sm:mt-14"
          >
            <span>{ui.hero.scrollInvite}</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </section>
  );
};
