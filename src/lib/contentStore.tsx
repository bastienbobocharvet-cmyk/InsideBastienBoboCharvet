import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import ambitionsJson from '@/content/ambitions.json';
import contactJson from '@/content/contact.json';
import educationJson from '@/content/education.json';
import experienceJson from '@/content/experience.json';
import profileJson from '@/content/profile.json';
import projectsJson from '@/content/projects.json';
import sportsJson from '@/content/sports.json';
import storyJson from '@/content/story.json';
import translationsJson from '@/content/translations.json';
import travelsJson from '@/content/travels.json';
import type { Language, SiteContentBundle, TranslationLocale } from '../types/content';

export const DEFAULT_CONTENT: SiteContentBundle = {
  profile: profileJson as SiteContentBundle['profile'],
  story: storyJson as SiteContentBundle['story'],
  education: educationJson as SiteContentBundle['education'],
  experience: experienceJson as SiteContentBundle['experience'],
  projects: projectsJson as SiteContentBundle['projects'],
  sports: sportsJson as SiteContentBundle['sports'],
  travels: travelsJson as SiteContentBundle['travels'],
  ambitions: ambitionsJson as SiteContentBundle['ambitions'],
  contact: contactJson as SiteContentBundle['contact'],
  translations: translationsJson as SiteContentBundle['translations'],
};

const LANG_STORAGE_KEY = 'insidebbc_language';
const DEV_DRAFT_STORAGE_KEY = 'insidebbc_dev_draft_v1';

interface ContentContextValue {
  content: SiteContentBundle;
  lang: Language;
  setLang: (lang: Language) => void;
  ui: TranslationLocale;
  isDevDraftActive: boolean;
  updateDevDraft: (next: SiteContentBundle) => void;
  resetDevDraft: () => void;
}

const ContentContext = createContext<ContentContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'fr';
  }
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'fr';
}

function getInitialContent(): { bundle: SiteContentBundle; isDraft: boolean } {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return { bundle: DEFAULT_CONTENT, isDraft: false };
  }
  try {
    const raw = window.localStorage.getItem(DEV_DRAFT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteContentBundle>;
      return {
        bundle: {
          ...DEFAULT_CONTENT,
          ...parsed,
        },
        isDraft: true,
      };
    }
  } catch {
    // Fallback cleanly to default JSON content
  }
  return { bundle: DEFAULT_CONTENT, isDraft: false };
}

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);
  const initial = useMemo(() => getInitialContent(), []);
  const [content, setContent] = useState<SiteContentBundle>(initial.bundle);
  const [isDevDraftActive, setIsDevDraftActive] = useState<boolean>(initial.isDraft);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const updateDevDraft = (next: SiteContentBundle) => {
    if (!import.meta.env.DEV) {
      return;
    }
    setContent(next);
    setIsDevDraftActive(true);
    try {
      window.localStorage.setItem(DEV_DRAFT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors on large embedded image previews
    }
  };

  const resetDevDraft = () => {
    if (!import.meta.env.DEV) {
      return;
    }
    setContent(DEFAULT_CONTENT);
    setIsDevDraftActive(false);
    try {
      window.localStorage.removeItem(DEV_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const ui = content.translations[lang] || content.translations.fr;

  return (
    <ContentContext.Provider
      value={{
        content,
        lang,
        setLang,
        ui,
        isDevDraftActive,
        updateDevDraft,
        resetDevDraft,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used within ContentProvider');
  }
  return ctx;
}
