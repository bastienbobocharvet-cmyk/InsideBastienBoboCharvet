import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useContent } from '../../lib/contentStore';
import { pickText } from '../../lib/utils';
import { EditorialToggle } from '../EditorialToggle';
import { ResilientImage } from '../ResilientImage';
import { Reveal } from '../Reveal';

export const PassionsSection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { sports } = content;
  const [challengeOpen, setChallengeOpen] = useState(false);

  const narrative = sports.narrative[lang] || sports.narrative.fr;

  return (
    <section
      id="passions"
      className="bg-[#080808] py-20 text-[#FFFFFF] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[#86868B]">
              {ui.sections.passions.kicker}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#FFFFFF] sm:text-5xl">
              {ui.sections.passions.title}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#86868B] sm:text-xl">
              {ui.sections.passions.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Running Hero Split: Dynamic Race Photography + Authentic Narrative */}
        <Reveal delayMs={80} className="mt-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="editorial-card overflow-hidden rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 lg:col-span-6">
              <div className="aspect-[1199/1312] h-full w-full">
                <ResilientImage
                  src={sports.heroPhoto.src}
                  alt={pickText(sports.heroPhoto.alt, lang)}
                  darkSurface
                  className="editorial-image h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-10 lg:col-span-6">
              <div className="space-y-4 text-[15.5px] leading-[1.7] text-[#F5F5F7]/90 sm:text-[16.5px]">
                {narrative.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#FFFFFF]/10 pt-6">
                {sports.strava.url ? (
                  <a
                    href={sports.strava.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#FFFFFF] underline underline-offset-4 transition-colors hover:text-[#D2D2D7]"
                  >
                    <span>
                      {ui.sections.passions.stravaLabel} · {sports.strava.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <p className="text-[13px] text-[#86868B]">
                    {ui.sections.passions.stravaPending}
                  </p>
                )}

                {sports.otherInterests.length > 0 && (
                  <p className="mt-2 text-[13px] text-[#86868B]">
                    {ui.sections.passions.otherInterestLabel} :{' '}
                    {sports.otherInterests.map((i) => pickText(i, lang)).join(' · ')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Athletic Milestones + Achievement Photo (running-01.webp) */}
        <Reveal delayMs={120} className="mt-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Result cards */}
            <div className="rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-9 lg:col-span-7">
              <h3 className="text-xs font-medium tracking-[0.02em] text-[#86868B]">
                {ui.sections.passions.resultsHeading}
              </h3>

              <div className="mt-6 divide-y divide-[#FFFFFF]/10">
                {sports.results.map((result) => {
                  const ranking = pickText(result.ranking, lang);
                  const metadata = [
                    result.distance,
                    result.time,
                    result.pace,
                    result.elevation,
                    result.date,
                    ranking,
                  ].filter(Boolean);

                  return (
                    <div key={result.id} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-[16.5px] font-semibold text-[#FFFFFF]">
                          {pickText(result.title, lang)}
                        </h4>
                        {metadata.length > 0 && (
                          <div className="font-tabular flex flex-wrap items-center gap-x-2 text-xs text-[#D2D2D7]">
                            {metadata.map((item, idx) => (
                              <React.Fragment key={idx}>
                                {idx > 0 && (
                                  <span aria-hidden="true" className="text-[#86868B]">
                                    ·
                                  </span>
                                )}
                                <span>{item}</span>
                              </React.Fragment>
                            ))}
                          </div>
                        )}
                      </div>
                      {pickText(result.story, lang) && (
                        <p className="mt-2 text-[14.5px] leading-[1.6] text-[#86868B]">
                          {pickText(result.story, lang)}
                        </p>
                      )}
                      {result.stravaLink && (
                        <a
                          href={result.stravaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#FFFFFF] underline underline-offset-4"
                        >
                          <span>{ui.actions.viewOnStrava}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Authentic Strava Achievement Photo (running-01.webp) */}
            <div className="editorial-card overflow-hidden rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 lg:col-span-5">
              <div className="aspect-[1012/1600] max-h-[560px] w-full">
                <ResilientImage
                  src={sports.achievementPhoto.src}
                  alt={pickText(sports.achievementPhoto.alt, lang)}
                  darkSurface
                  className="editorial-image h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Next Challenge: Ultra-trail 2027 (No fake progress %) */}
        <Reveal delayMs={150} className="mt-6">
          <div className="rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#86868B]">
                  <span>{ui.sections.passions.challengeHeading}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F5F5F7]/85">
                    {pickText(sports.nextChallenge.status, lang)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-tabular">
                    {pickText(sports.nextChallenge.targetPeriod, lang)}
                  </span>
                </div>
                <h3 className="mt-1.5 text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                  {pickText(sports.nextChallenge.title, lang)}
                </h3>
              </div>

              <EditorialToggle
                isOpen={challengeOpen}
                onClick={() => setChallengeOpen((prev) => !prev)}
                openLabel={ui.actions.open}
                closeLabel={ui.actions.close}
                variant="dark"
                controlsId="ultra-trail-panel"
              />
            </div>

            <div
              id="ultra-trail-panel"
              className="accordion-panel"
              data-open={challengeOpen ? 'true' : 'false'}
            >
              <div className="accordion-inner">
                <div className="mt-6 border-t border-[#FFFFFF]/10 pt-6">
                  <p className="max-w-3xl text-[15.5px] leading-[1.7] text-[#F5F5F7]/85">
                    {pickText(sports.nextChallenge.description, lang)}
                  </p>

                  {(sports.nextChallenge.raceName ||
                    sports.nextChallenge.distance ||
                    sports.nextChallenge.elevation) && (
                    <div className="font-tabular mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#D2D2D7]">
                      {sports.nextChallenge.raceName && (
                        <span>{sports.nextChallenge.raceName}</span>
                      )}
                      {sports.nextChallenge.distance && (
                        <span>{sports.nextChallenge.distance}</span>
                      )}
                      {sports.nextChallenge.elevation && (
                        <span>{sports.nextChallenge.elevation}</span>
                      )}
                    </div>
                  )}

                  {sports.nextChallenge.milestones.length > 0 && (
                    <ul className="mt-5 space-y-2 text-[14.5px] text-[#F5F5F7]/80">
                      {sports.nextChallenge.milestones.map((m, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#86868B]" />
                          <span>{pickText(m, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
