import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useContent } from '../../lib/contentStore';
import { pickText } from '../../lib/utils';
import { ResilientImage } from '../ResilientImage';
import { Reveal } from '../Reveal';

export const TravelsSection: React.FC = () => {
  const { content, lang, ui } = useContent();
  const { travels } = content;
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const introParagraphs = travels.intro[lang] || travels.intro.fr;
  const featuredDestinations = travels.destinations.filter((d) => d.featured);
  const secondaryDestinations = travels.destinations.filter((d) => !d.featured);
  const selectedDestination = travels.destinations.find((d) => d.id === selectedId) || null;

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const renderCard = (dest: (typeof travels.destinations)[number], large: boolean) => {
    const isSelected = selectedId === dest.id;
    return (
      <button
        key={dest.id}
        type="button"
        onClick={() => handleSelect(dest.id)}
        aria-expanded={isSelected}
        className={`editorial-card group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] ${
          isSelected
            ? 'border-[#1D1D1F] bg-[#F5F5F7]'
            : 'border-[#D2D2D7]/60 bg-[#F5F5F7] hover:border-[#86868B]'
        }`}
      >
        <div
          className={`w-full overflow-hidden ${
            large
              ? 'aspect-[4/3] sm:aspect-[16/11]'
              : dest.aspect === 'portrait'
                ? 'aspect-[4/5]'
                : 'aspect-[4/3] sm:aspect-[4/5]'
          }`}
        >
          <ResilientImage
            src={dest.photo}
            alt={pickText(dest.alt, lang)}
            className="editorial-image h-full w-full object-cover"
          />
        </div>

        <div className="flex w-full items-center justify-between gap-4 p-5 sm:p-6">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#1D1D1F] sm:text-xl">
              {pickText(dest.name, lang)}
            </h3>
            {pickText(dest.subtitle, lang) && (
              <p className="mt-0.5 truncate text-[13px] text-[#86868B]">
                {pickText(dest.subtitle, lang)}
              </p>
            )}
          </div>

          <span
            aria-hidden="true"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
              isSelected
                ? 'border-[#1D1D1F] bg-[#1D1D1F] text-[#FFFFFF]'
                : 'border-[#D2D2D7] bg-[#FFFFFF] text-[#1D1D1F] group-hover:border-[#1D1D1F]'
            }`}
          >
            {isSelected ? (
              <Minus className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Plus className="h-4 w-4" strokeWidth={2} />
            )}
          </span>
        </div>
      </button>
    );
  };

  return (
    <section
      id="voyages"
      className="bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium tracking-[0.01em] text-[#86868B]">
                {ui.sections.travels.kicker}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl">
                {ui.sections.travels.title}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-[#86868B] sm:text-xl">
                {ui.sections.travels.subtitle}
              </p>
            </div>

            <div className="space-y-4 text-[15.5px] leading-[1.7] text-[#1D1D1F]/90 lg:col-span-7">
              {introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Featured Row: Indonesia & Ireland */}
        {featuredDestinations.length > 0 && (
          <Reveal delayMs={80} className="mt-12">
            <div className="grid gap-6 md:grid-cols-2">
              {featuredDestinations.map((dest) => renderCard(dest, true))}
            </div>
          </Reveal>
        )}

        {/* Secondary Row: American West, Canada, Sri Lanka */}
        {secondaryDestinations.length > 0 && (
          <Reveal delayMs={120} className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {secondaryDestinations.map((dest) => renderCard(dest, false))}
            </div>
          </Reveal>
        )}

        {/* Inline Expanded Destination View (No popup) */}
        <div
          className="accordion-panel mt-6"
          data-open={selectedDestination ? 'true' : 'false'}
        >
          <div className="accordion-inner">
            {selectedDestination && (
              <div className="overflow-hidden rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/70 p-5 sm:p-9">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="overflow-hidden rounded-xl bg-[#FFFFFF] lg:col-span-7">
                    <div
                      className={`w-full ${
                        selectedDestination.aspect === 'portrait'
                          ? 'aspect-[3/4] max-h-[540px]'
                          : 'aspect-[16/10]'
                      }`}
                    >
                      <ResilientImage
                        src={selectedDestination.photo}
                        alt={pickText(selectedDestination.alt, lang)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      {pickText(selectedDestination.subtitle, lang) && (
                        <p className="text-xs font-medium text-[#86868B]">
                          {pickText(selectedDestination.subtitle, lang)}
                        </p>
                      )}
                      <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] sm:text-3xl">
                        {pickText(selectedDestination.name, lang)}
                      </h3>
                      {pickText(selectedDestination.story, lang) && (
                        <p className="mt-5 text-[15.5px] leading-[1.7] text-[#1D1D1F]/90">
                          {pickText(selectedDestination.story, lang)}
                        </p>
                      )}
                    </div>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#1D1D1F]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                        <span>{ui.sections.travels.closeGallery}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {selectedDestination.gallery.length > 0 && (
                  <div className="mt-6 grid gap-4 border-t border-[#D2D2D7]/60 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                    {selectedDestination.gallery.map((photo, idx) => (
                      <div
                        key={idx}
                        className="aspect-[4/3] overflow-hidden rounded-xl bg-[#FFFFFF]"
                      >
                        <ResilientImage
                          src={photo}
                          alt={`${pickText(selectedDestination.name, lang)} ${idx + 2}`}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Horizon: China (Explicitly marked as planned project, not visited yet) */}
        <Reveal delayMs={150} className="mt-8">
          <div className="rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/60 p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[#86868B]">
                  {ui.sections.travels.upcomingLabel} · {pickText(travels.upcomingProject.status, lang)}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#1D1D1F] sm:text-xl">
                  {pickText(travels.upcomingProject.name, lang)}
                </h3>
              </div>
            </div>
            <p className="mt-3 max-w-3xl text-[14.5px] leading-[1.65] text-[#86868B]">
              {pickText(travels.upcomingProject.description, lang)}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
