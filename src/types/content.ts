export type Language = 'fr' | 'en';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface LocalizedParagraphs {
  fr: string[];
  en: string[];
}

export interface ProfileContent {
  firstName: string;
  fullName: string;
  siteName: string;
  birthDate: string;
  portraitPro: string;
  signatureLight: string;
  signatureDark: string;
  cvUrl: string;
  intro: LocalizedParagraphs;
}

export interface StoryPhoto {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface StoryContent {
  photos: {
    toulon: StoryPhoto;
    paris: StoryPhoto;
    portraitNaturel: StoryPhoto;
  };
  lead: LocalizedParagraphs;
  expanded: LocalizedParagraphs;
}

export interface DegreeItem {
  id: string;
  institution: string;
  location: string;
  period: LocalizedText;
  title: LocalizedText;
  details: LocalizedText;
  logo: string;
}

export interface CertificationItem {
  id: string;
  organization: string;
  date: LocalizedText;
  title: LocalizedText;
}

export interface LanguageItem {
  name: LocalizedText;
  level: LocalizedText;
}

export interface ChinaExchange {
  university: string;
  status: LocalizedText;
  isCompleted: boolean;
  photos: string[];
  paragraphs: LocalizedParagraphs;
}

export interface EducationContent {
  mainPhoto: {
    src: string;
    alt: LocalizedText;
  };
  institution: string;
  program: LocalizedText;
  narrative: LocalizedParagraphs;
  degrees: DegreeItem[];
  academicInterests: LocalizedText[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  tools: string[];
  chinaExchange: ChinaExchange;
}

export interface ExperienceItem {
  id: string;
  featured: boolean;
  company: string;
  location: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  duration: LocalizedText;
  logo: string;
  photo: string;
  photoAlt: LocalizedText;
  summary: LocalizedText;
  missions: LocalizedParagraphs;
  workEnvironment: LocalizedText;
  professionalLearnings: LocalizedText;
  personalLearnings: LocalizedText;
}

export interface ExperienceContent {
  experiences: ExperienceItem[];
  fpaOrientation: {
    title: LocalizedText;
    paragraphs: LocalizedParagraphs;
    interestsLabel: LocalizedText;
    interests: LocalizedText[];
  };
}

export interface DigitalProjectItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  objective: LocalizedText;
  status: LocalizedText;
  date: string;
  screenshot: string;
  link: string;
}

export interface ProjectsContent {
  travelLearning: {
    title: LocalizedText;
    subtitle: LocalizedText;
    photos: {
      src: string;
      alt: LocalizedText;
      label: LocalizedText;
    }[];
    paragraphs: LocalizedParagraphs;
  };
  scouting: {
    title: LocalizedText;
    role: LocalizedText;
    location: string;
    period: LocalizedText;
    dimensions: LocalizedText[];
    points: LocalizedParagraphs;
    photos: string[];
  };
  digitalLab: {
    title: LocalizedText;
    subtitle: LocalizedText;
    paragraphs: LocalizedParagraphs;
    items: DigitalProjectItem[];
  };
}

export interface SportResultItem {
  id: string;
  title: LocalizedText;
  distance: string;
  time: string;
  pace: string;
  elevation: string;
  date: string;
  ranking: string | LocalizedText;
  photo: string;
  story: LocalizedText;
  stravaLink: string;
}

export interface SportsContent {
  heroPhoto: {
    src: string;
    alt: LocalizedText;
  };
  achievementPhoto: {
    src: string;
    alt: LocalizedText;
  };
  narrative: LocalizedParagraphs;
  results: SportResultItem[];
  nextChallenge: {
    title: LocalizedText;
    status: LocalizedText;
    targetPeriod: LocalizedText;
    description: LocalizedText;
    raceName: string;
    distance: string;
    elevation: string;
    milestones: LocalizedText[];
  };
  strava: {
    name: string;
    url: string;
  };
  otherInterests: LocalizedText[];
}

export interface TravelDestination {
  id: string;
  featured: boolean;
  aspect: 'landscape' | 'portrait';
  name: LocalizedText;
  subtitle: LocalizedText;
  photo: string;
  alt: LocalizedText;
  story: LocalizedText;
  gallery: string[];
}

export interface TravelsContent {
  intro: LocalizedParagraphs;
  destinations: TravelDestination[];
  upcomingProject: {
    name: LocalizedText;
    status: LocalizedText;
    description: LocalizedText;
  };
}

export interface AmbitionsContent {
  title: LocalizedText;
  paragraphs: LocalizedParagraphs;
}

export interface ContactContent {
  fullName: string;
  email: string;
  linkedinUrl: string;
}

export interface TranslationLocale {
  nav: {
    story: string;
    education: string;
    experience: string;
    beyond: string;
    passions: string;
    ambitions: string;
    contact: string;
  };
  hero: {
    downloadCv: string;
    scrollInvite: string;
  };
  actions: {
    open: string;
    close: string;
    readMore: string;
    readLess: string;
    backToTop: string;
    viewOnStrava: string;
    viewProject: string;
  };
  sections: {
    story: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    education: {
      kicker: string;
      title: string;
      subtitle: string;
      degreesHeading: string;
      interestsHeading: string;
      certificationsHeading: string;
      languagesHeading: string;
      chinaHeading: string;
    };
    experience: {
      kicker: string;
      title: string;
      subtitle: string;
      missionsLabel: string;
      environmentLabel: string;
      professionalLearningsLabel: string;
      personalLearningsLabel: string;
    };
    beyond: {
      kicker: string;
      title: string;
      subtitle: string;
      dimensionsLabel: string;
      projectsObjectiveLabel: string;
    };
    passions: {
      kicker: string;
      title: string;
      subtitle: string;
      resultsHeading: string;
      challengeHeading: string;
      stravaLabel: string;
      stravaPending: string;
      otherInterestLabel: string;
    };
    travels: {
      kicker: string;
      title: string;
      subtitle: string;
      upcomingLabel: string;
      closeGallery: string;
    };
    ambitions: {
      kicker: string;
      title: string;
    };
    contact: {
      title: string;
      emailLabel: string;
      linkedinLabel: string;
      cvLabel: string;
      note: string;
    };
  };
}

export interface TranslationsContent {
  fr: TranslationLocale;
  en: TranslationLocale;
}

export interface SiteContentBundle {
  profile: ProfileContent;
  story: StoryContent;
  education: EducationContent;
  experience: ExperienceContent;
  projects: ProjectsContent;
  sports: SportsContent;
  travels: TravelsContent;
  ambitions: AmbitionsContent;
  contact: ContactContent;
  translations: TranslationsContent;
}
