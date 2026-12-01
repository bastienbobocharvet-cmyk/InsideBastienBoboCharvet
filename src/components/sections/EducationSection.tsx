import React, { useState } from 'react';
import { useContent } from '../../lib/contentStore';
import { pickText } from '../../lib/utils';
import { EditorialToggle } from '../EditorialToggle';
import { ResilientImage } from '../ResilientImage';
import { Reveal } from '../Reveal';

export const EducationSection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { education } = content;
  const [chinaOpen, setChinaOpen] = useState(false);

  const narrative = education.narrative[lang] || education.narrative.fr;
  const chinaParagraphs =
    education.chinaExchange.paragraphs[lang] || education.chinaExchange.paragraphs.fr;

  return (
    <section
      id="parcours"
      className="bg-[#080808] py-20 text-[#FFFFFF] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[#86868B]">
              {ui.sections.education.kicker}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#FFFFFF] sm:text-5xl">
              {ui.sections.education.title}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#86868B] sm:text-xl">
              {ui.sections.education.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Main Split: Sorbonne Vertical Photo + Academic Narrative */}
        <Reveal delayMs={80} className="mt-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="editorial-card overflow-hidden rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 lg:col-span-5">
              <div className="h-full min-h-[380px] sm:min-h-[480px]">
                <ResilientImage
                  src={education.mainPhoto.src}
                  alt={pickText(education.mainPhoto.alt, lang)}
                  darkSurface
                  className="editorial-image h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-[0.01em] text-[#86868B]">
                  {education.institution}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#FFFFFF] sm:text-3xl">
                  {pickText(education.program, lang)}
                </h3>

                <div className="mt-7 space-y-4 text-[15.5px] leading-[1.7] text-[#F5F5F7]/85 sm:text-[16.5px]">
                  {narrative.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bento Details Row: Degrees, Quantitative Focus, Certifications & Languages */}
        <Reveal delayMs={130} className="mt-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Degrees Card */}
            <div className="rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-8 lg:col-span-5">
              <h3 className="text-xs font-medium tracking-[0.02em] text-[#86868B]">
                {ui.sections.education.degreesHeading}
              </h3>
              <div className="mt-6 divide-y divide-[#FFFFFF]/10">
                {education.degrees.map((degree) => (
                  <div key={degree.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[16px] font-semibold text-[#FFFFFF]">
                        {degree.institution}
                      </p>
                      <span className="font-tabular text-xs text-[#86868B] whitespace-nowrap shrink-0">
                        {pickText(degree.period, lang)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] text-[#F5F5F7]/85">
                      {pickText(degree.title, lang)}
                    </p>
                    <p className="mt-1 text-[13px] text-[#86868B]">
                      {pickText(degree.details, lang)} · {degree.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sober Quantitative Disciplines List (Zero skill bars / zero percentages) */}
            <div className="rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-8 lg:col-span-4">
              <h3 className="text-xs font-medium tracking-[0.02em] text-[#86868B]">
                {ui.sections.education.interestsHeading}
              </h3>
              <ul className="mt-6 divide-y divide-[#FFFFFF]/10">
                {education.academicInterests.map((interest, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0 text-[15px] text-[#F5F5F7]/90"
                  >
                    <span>{pickText(interest, lang)}</span>
                    <span className="font-tabular text-xs text-[#86868B]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications, Languages & Tools */}
            <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-8 lg:col-span-3">
              <div>
                <h3 className="text-xs font-medium tracking-[0.02em] text-[#86868B]">
                  {ui.sections.education.certificationsHeading}
                </h3>
                <div className="mt-4 space-y-4">
                  {education.certifications.map((cert) => (
                    <div key={cert.id}>
                      <p className="text-[14.5px] font-semibold text-[#FFFFFF]">
                        {cert.organization}
                      </p>
                      <p className="mt-0.5 text-[13.5px] text-[#F5F5F7]/80">
                        {pickText(cert.title, lang)}
                      </p>
                      <p className="mt-0.5 font-tabular text-xs text-[#86868B]">
                        {pickText(cert.date, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#FFFFFF]/10 pt-6">
                <h3 className="text-xs font-medium tracking-[0.02em] text-[#86868B]">
                  {ui.sections.education.languagesHeading}
                </h3>
                <div className="mt-4 space-y-2 text-[14px]">
                  {education.languages.map((language, idx) => (
                    <div key={idx} className="flex items-baseline justify-between gap-2">
                      <span className="text-[#FFFFFF]">{pickText(language.name, lang)}</span>
                      <span className="font-tabular text-xs text-[#86868B]">
                        {pickText(language.level, lang)}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[13px] text-[#86868B]">
                  {education.tools.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Expandable Card: International Exchange Project — China */}
        <Reveal delayMs={160} className="mt-6">
          <div className="rounded-2xl bg-[#1D1D1F] border border-[#FFFFFF]/10 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#86868B]">
                  <span>{ui.sections.education.chinaHeading}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F5F5F7]/85">
                    {pickText(education.chinaExchange.status, lang)}
                  </span>
                </div>
                <h3 className="mt-1.5 text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                  {education.chinaExchange.university}
                </h3>
              </div>

              <EditorialToggle
                isOpen={chinaOpen}
                onClick={() => setChinaOpen((prev) => !prev)}
                openLabel={ui.actions.open}
                closeLabel={ui.actions.close}
                variant="dark"
                controlsId="china-exchange-panel"
              />
            </div>

            <div
              id="china-exchange-panel"
              className="accordion-panel"
              data-open={chinaOpen ? 'true' : 'false'}
            >
              <div className="accordion-inner">
                <div className="mt-6 border-t border-[#FFFFFF]/10 pt-6">
                  <div className="max-w-3xl space-y-4 text-[15.5px] leading-[1.7] text-[#F5F5F7]/85">
                    {chinaParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {education.chinaExchange.photos.length > 0 && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {education.chinaExchange.photos.map((photo, idx) => (
                        <div
                          key={idx}
                          className="aspect-[4/3] overflow-hidden rounded-xl bg-[#080808]"
                        >
                          <ResilientImage
                            src={photo}
                            alt={`${education.chinaExchange.university} ${idx + 1}`}
                            darkSurface
                          />
                        </div>
                      ))}
                    </div>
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
