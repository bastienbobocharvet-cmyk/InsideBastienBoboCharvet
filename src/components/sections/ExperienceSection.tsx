import React, { useState } from 'react';
import { useContent } from '../../lib/contentStore';
import { pickText } from '../../lib/utils';
import { EditorialToggle } from '../EditorialToggle';
import { ResilientImage } from '../ResilientImage';
import { Reveal } from '../Reveal';

export const ExperienceSection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { experience } = content;

  // Featured Sheraton internship opens smoothly by default; others expand on click
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    experience.experiences.forEach((exp) => {
      initial[exp.id] = exp.featured;
    });
    return initial;
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experiences"
      className="bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[#86868B]">
              {ui.sections.experience.kicker}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl">
              {ui.sections.experience.title}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#86868B] sm:text-xl">
              {ui.sections.experience.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Chronological Editorial Experience Cards */}
        <div className="mt-12 space-y-6">
          {experience.experiences.map((exp, index) => {
            const isOpen = Boolean(openIds[exp.id]);
            const missions = exp.missions[lang] || exp.missions.fr;
            const workEnv = pickText(exp.workEnvironment, lang);
            const profLearn = pickText(exp.professionalLearnings, lang);
            const persLearn = pickText(exp.personalLearnings, lang);

            return (
              <Reveal key={exp.id} delayMs={index * 60}>
                <article className="overflow-hidden rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/60">
                  <div className="p-6 sm:p-9">
                    {/* Card Header */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4">
                        {exp.logo ? (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FFFFFF] border border-[#D2D2D7]/60 p-2">
                            <ResilientImage
                              src={exp.logo}
                              alt={exp.company}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div
                            aria-hidden="true"
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#D2D2D7]/60 text-base font-semibold text-[#1D1D1F]"
                          >
                            {exp.company.slice(0, 1)}
                          </div>
                        )}

                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#86868B]">
                            <span className="font-tabular">{pickText(exp.period, lang)}</span>
                            <span aria-hidden="true">·</span>
                            <span>{pickText(exp.location, lang)}</span>
                            {pickText(exp.duration, lang) && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-tabular">{pickText(exp.duration, lang)}</span>
                              </>
                            )}
                          </div>
                          <h3 className="mt-1 text-xl font-semibold tracking-[-0.015em] text-[#1D1D1F] sm:text-2xl">
                            {exp.company}
                          </h3>
                          <p className="mt-0.5 text-[15px] font-medium text-[#1D1D1F]/80">
                            {pickText(exp.role, lang)}
                          </p>
                        </div>
                      </div>

                      <EditorialToggle
                        isOpen={isOpen}
                        onClick={() => toggleItem(exp.id)}
                        openLabel={ui.actions.open}
                        closeLabel={ui.actions.close}
                        controlsId={`exp-panel-${exp.id}`}
                      />
                    </div>

                    <p className="mt-5 max-w-3xl text-[15.5px] leading-[1.68] text-[#1D1D1F]/85">
                      {pickText(exp.summary, lang)}
                    </p>

                    {/* Expandable Detailed Content */}
                    <div
                      id={`exp-panel-${exp.id}`}
                      className="accordion-panel"
                      data-open={isOpen ? 'true' : 'false'}
                    >
                      <div className="accordion-inner">
                        <div className="mt-7 border-t border-[#D2D2D7]/70 pt-7">
                          <div
                            className={`grid gap-8 ${
                              exp.photo ? 'lg:grid-cols-12 lg:items-start' : ''
                            }`}
                          >
                            {exp.photo && (
                              <div className="overflow-hidden rounded-xl bg-[#FFFFFF] border border-[#D2D2D7]/50 lg:col-span-5">
                                <div className="aspect-[3/4]">
                                  <ResilientImage
                                    src={exp.photo}
                                    alt={pickText(exp.photoAlt, lang) || exp.company}
                                    className="h-full w-full object-cover object-top"
                                  />
                                </div>
                              </div>
                            )}

                            <div
                              className={`space-y-6 ${
                                exp.photo ? 'lg:col-span-7' : 'max-w-3xl'
                              }`}
                            >
                              <div>
                                <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                                  {ui.sections.experience.missionsLabel}
                                </h4>
                                <ul className="mt-3 space-y-2.5 text-[15px] leading-[1.65] text-[#1D1D1F]/90">
                                  {missions.map((mission, idx) => (
                                    <li key={idx} className="flex gap-3">
                                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#86868B]" />
                                      <span>{mission}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {workEnv && (
                                <div>
                                  <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                                    {ui.sections.experience.environmentLabel}
                                  </h4>
                                  <p className="mt-2 text-[15px] leading-[1.65] text-[#1D1D1F]/90">
                                    {workEnv}
                                  </p>
                                </div>
                              )}

                              {(profLearn || persLearn) && (
                                <div className="grid gap-6 border-t border-[#D2D2D7]/60 pt-5 sm:grid-cols-2">
                                  {profLearn && (
                                    <div>
                                      <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                                        {ui.sections.experience.professionalLearningsLabel}
                                      </h4>
                                      <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D1D1F]/90">
                                        {profLearn}
                                      </p>
                                    </div>
                                  )}
                                  {persLearn && (
                                    <div>
                                      <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#86868B]">
                                        {ui.sections.experience.personalLearningsLabel}
                                      </h4>
                                      <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D1D1F]/90">
                                        {persLearn}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* FP&A Professional Orientation Card */}
        <Reveal delayMs={140} className="mt-10">
          <div className="rounded-2xl bg-[#1D1D1F] p-6 text-[#FFFFFF] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#FFFFFF] sm:text-3xl">
                  {pickText(experience.fpaOrientation.title, lang)}
                </h3>
                <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#F5F5F7]/85">
                  {(
                    experience.fpaOrientation.paragraphs[lang] ||
                    experience.fpaOrientation.paragraphs.fr
                  ).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[#FFFFFF]/10 lg:pl-8">
                <p className="text-xs font-medium tracking-[0.02em] text-[#86868B]">
                  {pickText(experience.fpaOrientation.interestsLabel, lang)}
                </p>
                <ul className="mt-4 divide-y divide-[#FFFFFF]/10">
                  {experience.fpaOrientation.interests.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0 text-[15px] text-[#F5F5F7]/90"
                    >
                      <span>{pickText(item, lang)}</span>
                      <span className="font-tabular text-xs text-[#86868B]">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
