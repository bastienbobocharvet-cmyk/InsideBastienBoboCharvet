import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useContent } from '../../lib/contentStore';
import { pickText, resolveAssetUrl } from '../../lib/utils';
import { EditorialToggle } from '../EditorialToggle';
import { ResilientImage } from '../ResilientImage';
import { Reveal } from '../Reveal';

type BeyondCardKey = 'travelLearning' | 'scouting' | 'digitalLab';

export const BeyondSection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { projects } = content;

  const [openCards, setOpenCards] = useState<Record<BeyondCardKey, boolean>>({
    travelLearning: false,
    scouting: false,
    digitalLab: false,
  });

  const toggleCard = (key: BeyondCardKey) => {
    setOpenCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="au-dela"
      className="bg-[#F5F5F7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[#86868B]">
              {ui.sections.beyond.kicker}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl">
              {ui.sections.beyond.title}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[#86868B] sm:text-xl">
              {ui.sections.beyond.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          {/* Card 1: Apprendre en voyageant (Full-width Bento Card) */}
          <Reveal delayMs={60}>
            <article className="overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/60">
              <div className="grid sm:grid-cols-2">
                {projects.travelLearning.photos.map((photo, idx) => (
                  <div
                    key={idx}
                    className="editorial-card relative aspect-[16/10] overflow-hidden bg-[#F5F5F7]"
                  >
                    <ResilientImage
                      src={photo.src}
                      alt={pickText(photo.alt, lang)}
                      className="editorial-image h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808]/65 via-[#080808]/15 to-transparent p-5">
                      <p className="text-xs font-medium text-[#FFFFFF]">
                        {pickText(photo.label, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#86868B]">
                      {pickText(projects.travelLearning.subtitle, lang)}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {pickText(projects.travelLearning.title, lang)}
                    </h3>
                  </div>

                  <EditorialToggle
                    isOpen={openCards.travelLearning}
                    onClick={() => toggleCard('travelLearning')}
                    openLabel={ui.actions.open}
                    closeLabel={ui.actions.close}
                    controlsId="beyond-travel-panel"
                  />
                </div>

                <p className="mt-5 max-w-3xl text-[15.5px] leading-[1.7] text-[#1D1D1F]/90">
                  {(projects.travelLearning.paragraphs[lang] || projects.travelLearning.paragraphs.fr)[0]}
                </p>

                <div
                  id="beyond-travel-panel"
                  className="accordion-panel"
                  data-open={openCards.travelLearning ? 'true' : 'false'}
                >
                  <div className="accordion-inner">
                    <div className="mt-5 max-w-3xl space-y-4 border-t border-[#D2D2D7]/60 pt-5 text-[15.5px] leading-[1.7] text-[#1D1D1F]/90">
                      {(projects.travelLearning.paragraphs[lang] || projects.travelLearning.paragraphs.fr)
                        .slice(1)
                        .map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Row 2: Card 2 (Scouting) & Card 3 (AI / Digital Experiments) */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Card 2: Engagement et scoutisme */}
            <Reveal delayMs={100} className="lg:col-span-5">
              <article className="rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/60 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#86868B]">
                      <span className="font-tabular">{pickText(projects.scouting.period, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{projects.scouting.location}</span>
                    </div>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {pickText(projects.scouting.title, lang)}
                    </h3>
                    <p className="mt-1 text-[14.5px] font-medium text-[#1D1D1F]/80">
                      {pickText(projects.scouting.role, lang)}
                    </p>
                  </div>

                  <EditorialToggle
                    isOpen={openCards.scouting}
                    onClick={() => toggleCard('scouting')}
                    openLabel={ui.actions.open}
                    closeLabel={ui.actions.close}
                    controlsId="beyond-scouting-panel"
                  />
                </div>

                {/* Human dimensions: clean unboxed grid */}
                <div className="mt-6">
                  <p className="text-xs font-medium text-[#86868B]">
                    {ui.sections.beyond.dimensionsLabel}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#D2D2D7]/50 pt-4">
                    {projects.scouting.dimensions.map((dim, idx) => (
                      <div key={idx} className="text-[14.5px] font-medium text-[#1D1D1F]">
                        {pickText(dim, lang)}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  id="beyond-scouting-panel"
                  className="accordion-panel"
                  data-open={openCards.scouting ? 'true' : 'false'}
                >
                  <div className="accordion-inner">
                    <div className="mt-6 border-t border-[#D2D2D7]/60 pt-5">
                      <ul className="space-y-3 text-[15px] leading-[1.65] text-[#1D1D1F]/90">
                        {(projects.scouting.points[lang] || projects.scouting.points.fr).map(
                          (point, idx) => (
                            <li key={idx} className="flex gap-3">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#86868B]" />
                              <span>{point}</span>
                            </li>
                          )
                        )}
                      </ul>

                      {projects.scouting.photos.length > 0 && (
                        <div className="mt-5 grid grid-cols-2 gap-3">
                          {projects.scouting.photos.map((photo, idx) => (
                            <div
                              key={idx}
                              className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F5F5F7]"
                            >
                              <ResilientImage
                                src={photo}
                                alt={`${pickText(projects.scouting.title, lang)} ${idx + 1}`}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Card 3: Créer et expérimenter */}
            <Reveal delayMs={140} className="lg:col-span-7">
              <article className="rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/60 p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#86868B]">
                      {pickText(projects.digitalLab.subtitle, lang)}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {pickText(projects.digitalLab.title, lang)}
                    </h3>
                  </div>

                  <EditorialToggle
                    isOpen={openCards.digitalLab}
                    onClick={() => toggleCard('digitalLab')}
                    openLabel={ui.actions.open}
                    closeLabel={ui.actions.close}
                    controlsId="beyond-digital-panel"
                  />
                </div>

                <div className="mt-5 space-y-3.5 text-[15.5px] leading-[1.7] text-[#1D1D1F]/90">
                  {(projects.digitalLab.paragraphs[lang] || projects.digitalLab.paragraphs.fr).map(
                    (p, idx) => (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>

                <div
                  id="beyond-digital-panel"
                  className="accordion-panel"
                  data-open={openCards.digitalLab ? 'true' : 'false'}
                >
                  <div className="accordion-inner">
                    <div className="mt-6 divide-y divide-[#D2D2D7]/60 border-t border-[#D2D2D7]/60 pt-4">
                      {projects.digitalLab.items.map((item) => (
                        <div key={item.id} className="py-5 first:pt-2 last:pb-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-[16px] font-semibold text-[#1D1D1F]">
                              {pickText(item.name, lang)}
                            </h4>
                            <span className="text-xs font-medium text-[#86868B]">
                              {pickText(item.status, lang)}
                              {item.date ? ` · ${item.date}` : ''}
                            </span>
                          </div>
                          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#1D1D1F]/85">
                            {pickText(item.description, lang)}
                          </p>
                          {pickText(item.objective, lang) && (
                            <p className="mt-2 text-[13.5px] text-[#86868B]">
                              <span className="font-medium text-[#1D1D1F]/75">
                                {ui.sections.beyond.projectsObjectiveLabel} :{' '}
                              </span>
                              {pickText(item.objective, lang)}
                            </p>
                          )}
                          {item.screenshot && (
                            <div className="mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-[#D2D2D7]/50 bg-[#F5F5F7]">
                              <ResilientImage
                                src={item.screenshot}
                                alt={pickText(item.name, lang)}
                              />
                            </div>
                          )}
                          {item.link && (
                            <a
                              href={resolveAssetUrl(item.link)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1D1D1F] underline underline-offset-4 hover:text-[#86868B]"
                            >
                              <span>{ui.actions.viewProject}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
