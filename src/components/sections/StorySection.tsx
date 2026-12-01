import React, { useState } from 'react';
import { useContent } from '../../lib/contentStore';
import { pickText } from '../../lib/utils';
import { EditorialToggle } from '../EditorialToggle';
import { ResilientImage } from '../ResilientImage';
import { Reveal } from '../Reveal';

export const StorySection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { story } = content;
  const [isOpen, setIsOpen] = useState(false);

  const leadParagraphs = story.lead[lang] || story.lead.fr;
  const expandedParagraphs = story.expanded[lang] || story.expanded.fr;

  return (
    <section
      id="mon-histoire"
      className="bg-[#F5F5F7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[#86868B]">
              {ui.sections.story.kicker}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl">
              {ui.sections.story.title}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#86868B] sm:text-xl">
              {ui.sections.story.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Bento 1: Immersive Toulon Opening Card */}
        <Reveal delayMs={80} className="mt-12">
          <article className="editorial-card overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/60">
            <div className="aspect-[16/10] w-full overflow-hidden sm:aspect-[21/9]">
              <ResilientImage
                src={story.photos.toulon.src}
                alt={pickText(story.photos.toulon.alt, lang)}
                className="editorial-image h-full w-full object-cover"
              />
            </div>

            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#86868B]">
                  {pickText(story.photos.toulon.caption, lang)}
                </p>
              </div>
              <div className="space-y-4 text-[15.5px] leading-[1.7] text-[#1D1D1F]/90 sm:text-[16.5px] lg:col-span-8">
                {leadParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </article>
        </Reveal>

        {/* Bento 2: Paris Transition + Expandable Story */}
        <Reveal delayMs={140} className="mt-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Paris Vertical Photo */}
            <div className="editorial-card overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/60 lg:col-span-5">
              <div className="relative h-full min-h-[360px] sm:min-h-[440px]">
                <ResilientImage
                  src={story.photos.paris.src}
                  alt={pickText(story.photos.paris.alt, lang)}
                  className="editorial-image h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808]/70 via-[#080808]/20 to-transparent p-6">
                  <p className="text-[13px] font-medium text-[#FFFFFF]">
                    {pickText(story.photos.paris.caption, lang)}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Reflective Story Card with inline expansion */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/60 p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 overflow-hidden rounded-xl bg-[#F5F5F7] border border-[#D2D2D7]/50 shrink-0">
                      <ResilientImage
                        src={story.photos.portraitNaturel.src}
                        alt={pickText(story.photos.portraitNaturel.alt, lang)}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-[#1D1D1F]">
                        {content.profile.firstName}
                      </p>
                      <p className="text-[13px] text-[#86868B]">
                        {pickText(story.photos.portraitNaturel.caption, lang)}
                      </p>
                    </div>
                  </div>

                  <EditorialToggle
                    isOpen={isOpen}
                    onClick={() => setIsOpen((prev) => !prev)}
                    openLabel={ui.actions.readMore}
                    closeLabel={ui.actions.readLess}
                    controlsId="story-expanded-panel"
                  />
                </div>

                {/* Preview excerpt when collapsed so card feels complete and inviting */}
                <div className="mt-7 space-y-4 text-[15.5px] leading-[1.7] text-[#1D1D1F]/90 sm:text-[16.5px]">
                  <p>{expandedParagraphs[0]}</p>
                  <p>{expandedParagraphs[1]}</p>
                </div>

                {/* Expandable inline continuation */}
                <div
                  id="story-expanded-panel"
                  className="accordion-panel"
                  data-open={isOpen ? 'true' : 'false'}
                >
                  <div className="accordion-inner">
                    <div className="mt-6 space-y-4 border-t border-[#D2D2D7]/60 pt-6 text-[15.5px] leading-[1.7] text-[#1D1D1F]/90 sm:text-[16.5px]">
                      {expandedParagraphs.slice(2).map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {!isOpen && (
                <div className="mt-8 border-t border-[#D2D2D7]/50 pt-5">
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="text-[13px] font-medium text-[#86868B] transition-colors hover:text-[#1D1D1F]"
                  >
                    {lang === 'fr'
                      ? 'Découvrir la suite de mon parcours universitaire et ce que cette étape m’a appris →'
                      : 'Read more about how my academic path evolved and what that period taught me →'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
