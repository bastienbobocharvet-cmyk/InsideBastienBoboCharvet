import React, { Suspense, useState } from 'react';
import { ContentProvider } from './lib/contentStore';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { StorySection } from './components/sections/StorySection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { BeyondSection } from './components/sections/BeyondSection';
import { PassionsSection } from './components/sections/PassionsSection';
import { TravelsSection } from './components/sections/TravelsSection';
import { AmbitionsSection } from './components/sections/AmbitionsSection';
import { FooterContact } from './components/sections/FooterContact';

const DevLocalEditor = import.meta.env.DEV
  ? React.lazy(() =>
      import('@dev-editor').then((m) => ({
        default: m.LocalContentEditor,
      }))
    )
  : null;

export default function App() {
  const [editorOpen, setEditorOpen] = useState(false);

  return (
    <ContentProvider>
      <div className="min-h-screen bg-[#FFFFFF] text-[#1D1D1F]">
        <Navbar />
        <main>
          <HeroSection />
          <StorySection />
          <EducationSection />
          <ExperienceSection />
          <BeyondSection />
          <PassionsSection />
          <TravelsSection />
          <AmbitionsSection />
        </main>
        <FooterContact
          onOpenEditor={
            import.meta.env.DEV ? () => setEditorOpen(true) : undefined
          }
        />

        {import.meta.env.DEV && editorOpen && DevLocalEditor && (
          <Suspense fallback={null}>
            <DevLocalEditor onClose={() => setEditorOpen(false)} />
          </Suspense>
        )}
      </div>
    </ContentProvider>
  );
}
