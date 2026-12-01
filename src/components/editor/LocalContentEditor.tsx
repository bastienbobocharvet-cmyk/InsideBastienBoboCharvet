import React, { useState } from 'react';
import { Download, Eye, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { DEFAULT_CONTENT, useContent } from '../../lib/contentStore';
import type { SiteContentBundle } from '../../types/content';

interface LocalContentEditorProps {
  onClose: () => void;
}

type EditorTab =
  | 'profile'
  | 'story'
  | 'education'
  | 'experience'
  | 'projects'
  | 'sports'
  | 'travels'
  | 'ambitions'
  | 'contact'
  | 'translations';

const TABS: { key: EditorTab; label: string; filename: string }[] = [
  { key: 'profile', label: 'Profil & CV', filename: 'profile.json' },
  { key: 'story', label: 'Mon histoire', filename: 'story.json' },
  { key: 'education', label: 'Parcours & Chine', filename: 'education.json' },
  { key: 'experience', label: 'Expériences', filename: 'experience.json' },
  { key: 'projects', label: 'Au-delà & Projets', filename: 'projects.json' },
  { key: 'sports', label: 'Sport & Trail', filename: 'sports.json' },
  { key: 'travels', label: 'Voyages', filename: 'travels.json' },
  { key: 'ambitions', label: 'Ambitions', filename: 'ambitions.json' },
  { key: 'contact', label: 'Contact', filename: 'contact.json' },
  { key: 'translations', label: 'Traductions', filename: 'translations.json' },
];

function downloadJsonFile(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const LocalContentEditor: React.FC<LocalContentEditorProps> = ({ onClose }) => {
  const { content, isDevDraftActive, updateDevDraft, resetDevDraft } = useContent();
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [previewMode, setPreviewMode] = useState(false);
  const [rawJsonError, setRawJsonError] = useState<string | null>(null);

  const updateSection = <K extends keyof SiteContentBundle>(
    section: K,
    value: SiteContentBundle[K]
  ) => {
    updateDevDraft({
      ...content,
      [section]: value,
    });
  };

  const handleImageFilePreview = (
    file: File | undefined,
    onDataUrl: (dataUrl: string, fileName: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onDataUrl(reader.result, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportCurrent = () => {
    const tabMeta = TABS.find((t) => t.key === activeTab);
    if (!tabMeta) return;
    downloadJsonFile(tabMeta.filename, content[activeTab]);
  };

  const handleExportAll = () => {
    TABS.forEach((t, idx) => {
      setTimeout(() => {
        downloadJsonFile(t.filename, content[t.key]);
      }, idx * 120);
    });
  };

  const inputClass =
    'w-full rounded-xl border border-[#D2D2D7] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:border-[#1D1D1F] focus:outline-none';
  const labelClass = 'block text-xs font-medium text-[#86868B] mb-1.5';

  if (previewMode) {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-full border border-[#D2D2D7] bg-[#FFFFFF]/95 px-4 py-2.5 shadow-lg backdrop-blur-md">
        <span className="text-xs font-medium text-[#1D1D1F]">
          Aperçu local actif
        </span>
        <button
          type="button"
          onClick={() => setPreviewMode(false)}
          className="rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
        >
          Revenir à l’éditeur
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D2D2D7] bg-[#FFFFFF] px-5 py-3.5">
        <div>
          <h2 className="text-base font-semibold text-[#1D1D1F]">
            Éditeur de contenu local · {content.profile.siteName}
          </h2>
          <p className="text-xs text-[#86868B]">
            Disponible uniquement en développement local (exclu du site public déployé).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] hover:border-[#1D1D1F]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Prévisualiser le site</span>
          </button>

          <button
            type="button"
            onClick={handleExportCurrent}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] hover:border-[#1D1D1F]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exporter {TABS.find((t) => t.key === activeTab)?.filename}</span>
          </button>

          <button
            type="button"
            onClick={handleExportAll}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 py-1.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#080808]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Tout exporter (JSON)</span>
          </button>

          {isDevDraftActive && (
            <button
              type="button"
              onClick={resetDevDraft}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#86868B] hover:text-[#1D1D1F]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Réinitialiser</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'éditeur"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D2D2D7] bg-[#FFFFFF] text-[#1D1D1F] hover:border-[#1D1D1F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Honest Local-Only Notice */}
      <div className="border-b border-[#D2D2D7] bg-[#FFFFFF] px-5 py-2.5 text-xs text-[#86868B]">
        Important : les modifications effectuées ici sont enregistrées uniquement dans votre navigateur pour prévisualisation. Pour mettre à jour le site public, exportez les fichiers JSON modifiés dans le dossier <code className="font-mono text-[#1D1D1F]">content/</code>, placez vos nouvelles images/CV dans <code className="font-mono text-[#1D1D1F]">public/assets/</code>, puis recompilez et republiez.
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Tabs */}
        <aside className="w-56 shrink-0 overflow-y-auto border-r border-[#D2D2D7] bg-[#FFFFFF] p-3">
          <nav className="space-y-1">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setRawJsonError(null);
                  setActiveTab(tab.key);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                    : 'text-[#1D1D1F] hover:bg-[#F5F5F7]'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Form Panel */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="mx-auto max-w-3xl space-y-8">
            {activeTab === 'profile' && (
              <div className="space-y-6 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <h3 className="text-lg font-semibold">Profil, Portrait & CV</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Prénom affiché</label>
                    <input
                      type="text"
                      value={content.profile.firstName}
                      onChange={(e) =>
                        updateSection('profile', { ...content.profile, firstName: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Chemin du CV public (ex: assets/cv.pdf)</label>
                    <input
                      type="text"
                      placeholder="Laisser vide tant que le CV public n'est pas prêt"
                      value={content.profile.cvUrl}
                      onChange={(e) =>
                        updateSection('profile', { ...content.profile, cvUrl: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Portrait principal (chemin dans public/assets/)</label>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="text"
                      value={content.profile.portraitPro}
                      onChange={(e) =>
                        updateSection('profile', { ...content.profile, portraitPro: e.target.value })
                      }
                      className={`${inputClass} flex-1`}
                    />
                    <label className="cursor-pointer rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-xs font-medium hover:border-[#1D1D1F]">
                      Prévisualiser une image locale
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFilePreview(e.target.files?.[0], (dataUrl) =>
                            updateSection('profile', { ...content.profile, portraitPro: dataUrl })
                          )
                        }
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    Présentation (FR) — un paragraphe par ligne (utilise {'{{age}}'} pour l’âge dynamique)
                  </label>
                  <textarea
                    rows={8}
                    value={content.profile.intro.fr.join('\n\n')}
                    onChange={(e) =>
                      updateSection('profile', {
                        ...content.profile,
                        intro: {
                          ...content.profile.intro,
                          fr: e.target.value.split(/\n{2,}/).filter(Boolean),
                        },
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Introduction (EN)</label>
                  <textarea
                    rows={8}
                    value={content.profile.intro.en.join('\n\n')}
                    onChange={(e) =>
                      updateSection('profile', {
                        ...content.profile,
                        intro: {
                          ...content.profile.intro,
                          en: e.target.value.split(/\n{2,}/).filter(Boolean),
                        },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {activeTab === 'story' && (
              <div className="space-y-6 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <h3 className="text-lg font-semibold">Mon histoire</h3>
                <div>
                  <label className={labelClass}>Ouverture Toulon / Paris (FR — paragraphes séparés par une ligne vide)</label>
                  <textarea
                    rows={5}
                    value={content.story.lead.fr.join('\n\n')}
                    onChange={(e) =>
                      updateSection('story', {
                        ...content.story,
                        lead: {
                          ...content.story.lead,
                          fr: e.target.value.split(/\n{2,}/).filter(Boolean),
                        },
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Suite du récit (FR — paragraphes séparés par une ligne vide)</label>
                  <textarea
                    rows={10}
                    value={content.story.expanded.fr.join('\n\n')}
                    onChange={(e) =>
                      updateSection('story', {
                        ...content.story,
                        expanded: {
                          ...content.story.expanded,
                          fr: e.target.value.split(/\n{2,}/).filter(Boolean),
                        },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-6">
                <div className="space-y-4 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Formations & Diplômes</h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateSection('education', {
                          ...content.education,
                          degrees: [
                            ...content.education.degrees,
                            {
                              id: `degree-${Date.now()}`,
                              institution: 'Nouvelle formation',
                              location: 'Paris, France',
                              period: { fr: '2026 – 2028', en: '2026 – 2028' },
                              title: { fr: 'Master', en: 'Master Degree' },
                              details: { fr: '', en: '' },
                              logo: '',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Ajouter une formation</span>
                    </button>
                  </div>

                  {content.education.degrees.map((deg, idx) => (
                    <div key={deg.id} className="space-y-3 rounded-xl bg-[#F5F5F7] p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#86868B]">
                          Formation #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSection('education', {
                              ...content.education,
                              degrees: content.education.degrees.filter((d) => d.id !== deg.id),
                            })
                          }
                          className="text-xs text-[#86868B] hover:text-[#1D1D1F]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={deg.institution}
                          onChange={(e) => {
                            const next = [...content.education.degrees];
                            next[idx] = { ...deg, institution: e.target.value };
                            updateSection('education', { ...content.education, degrees: next });
                          }}
                          placeholder="Établissement"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={deg.period.fr}
                          onChange={(e) => {
                            const next = [...content.education.degrees];
                            next[idx] = {
                              ...deg,
                              period: { ...deg.period, fr: e.target.value },
                            };
                            updateSection('education', { ...content.education, degrees: next });
                          }}
                          placeholder="Période (FR)"
                          className={inputClass}
                        />
                      </div>
                      <input
                        type="text"
                        value={deg.title.fr}
                        onChange={(e) => {
                          const next = [...content.education.degrees];
                          next[idx] = { ...deg, title: { ...deg.title, fr: e.target.value } };
                          updateSection('education', { ...content.education, degrees: next });
                        }}
                        placeholder="Intitulé du diplôme (FR)"
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>

                {/* China Exchange Card */}
                <div className="space-y-4 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                  <h3 className="text-lg font-semibold">Échange en Chine — Renmin University</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Statut (FR)</label>
                      <input
                        type="text"
                        value={content.education.chinaExchange.status.fr}
                        onChange={(e) =>
                          updateSection('education', {
                            ...content.education,
                            chinaExchange: {
                              ...content.education.chinaExchange,
                              status: {
                                ...content.education.chinaExchange.status,
                                fr: e.target.value,
                              },
                            },
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Statut (EN)</label>
                      <input
                        type="text"
                        value={content.education.chinaExchange.status.en}
                        onChange={(e) =>
                          updateSection('education', {
                            ...content.education,
                            chinaExchange: {
                              ...content.education.chinaExchange,
                              status: {
                                ...content.education.chinaExchange.status,
                                en: e.target.value,
                              },
                            },
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>
                      Photos de l’échange (chemins séparés par des virgules, ex: assets/chine-01.webp)
                    </label>
                    <input
                      type="text"
                      value={content.education.chinaExchange.photos.join(', ')}
                      onChange={(e) =>
                        updateSection('education', {
                          ...content.education,
                          chinaExchange: {
                            ...content.education.chinaExchange,
                            photos: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-6 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Expériences professionnelles</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('experience', {
                        ...content.experience,
                        experiences: [
                          {
                            id: `exp-${Date.now()}`,
                            featured: false,
                            company: 'Nouvelle entreprise',
                            location: { fr: 'Paris, France', en: 'Paris, France' },
                            role: { fr: 'Poste', en: 'Role' },
                            period: { fr: 'Dates', en: 'Dates' },
                            duration: { fr: '', en: '' },
                            logo: '',
                            photo: '',
                            photoAlt: { fr: '', en: '' },
                            summary: { fr: '', en: '' },
                            missions: { fr: [''], en: [''] },
                            workEnvironment: { fr: '', en: '' },
                            professionalLearnings: { fr: '', en: '' },
                            personalLearnings: { fr: '', en: '' },
                          },
                          ...content.experience.experiences,
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Ajouter une expérience</span>
                  </button>
                </div>

                {content.experience.experiences.map((exp, idx) => (
                  <div key={exp.id} className="space-y-3 rounded-xl bg-[#F5F5F7] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{exp.company}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection('experience', {
                            ...content.experience,
                            experiences: content.experience.experiences.filter((x) => x.id !== exp.id),
                          })
                        }
                        className="text-[#86868B] hover:text-[#1D1D1F]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => {
                          const next = [...content.experience.experiences];
                          next[idx] = { ...exp, company: e.target.value };
                          updateSection('experience', { ...content.experience, experiences: next });
                        }}
                        placeholder="Entreprise"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={exp.role.fr}
                        onChange={(e) => {
                          const next = [...content.experience.experiences];
                          next[idx] = { ...exp, role: { ...exp.role, fr: e.target.value } };
                          updateSection('experience', { ...content.experience, experiences: next });
                        }}
                        placeholder="Poste (FR)"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={exp.period.fr}
                        onChange={(e) => {
                          const next = [...content.experience.experiences];
                          next[idx] = { ...exp, period: { ...exp.period, fr: e.target.value } };
                          updateSection('experience', { ...content.experience, experiences: next });
                        }}
                        placeholder="Dates (FR)"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={exp.logo}
                        onChange={(e) => {
                          const next = [...content.experience.experiences];
                          next[idx] = { ...exp, logo: e.target.value };
                          updateSection('experience', { ...content.experience, experiences: next });
                        }}
                        placeholder="Chemin du logo (ex: assets/logo-sheraton.png)"
                        className={inputClass}
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={exp.summary.fr}
                      onChange={(e) => {
                        const next = [...content.experience.experiences];
                        next[idx] = { ...exp, summary: { ...exp.summary, fr: e.target.value } };
                        updateSection('experience', { ...content.experience, experiences: next });
                      }}
                      placeholder="Résumé (FR)"
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-6 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Projets numériques & IA</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('projects', {
                        ...content.projects,
                        digitalLab: {
                          ...content.projects.digitalLab,
                          items: [
                            ...content.projects.digitalLab.items,
                            {
                              id: `proj-${Date.now()}`,
                              name: { fr: 'Nouveau projet', en: 'New project' },
                              description: { fr: '', en: '' },
                              objective: { fr: '', en: '' },
                              status: { fr: 'En cours', en: 'In progress' },
                              date: '',
                              screenshot: '',
                              link: '',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Ajouter un projet</span>
                  </button>
                </div>

                {content.projects.digitalLab.items.map((item, idx) => (
                  <div key={item.id} className="space-y-3 rounded-xl bg-[#F5F5F7] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{item.name.fr}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection('projects', {
                            ...content.projects,
                            digitalLab: {
                              ...content.projects.digitalLab,
                              items: content.projects.digitalLab.items.filter(
                                (p) => p.id !== item.id
                              ),
                            },
                          })
                        }
                        className="text-[#86868B] hover:text-[#1D1D1F]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={item.name.fr}
                      onChange={(e) => {
                        const next = [...content.projects.digitalLab.items];
                        next[idx] = { ...item, name: { ...item.name, fr: e.target.value } };
                        updateSection('projects', {
                          ...content.projects,
                          digitalLab: { ...content.projects.digitalLab, items: next },
                        });
                      }}
                      placeholder="Nom du projet (FR)"
                      className={inputClass}
                    />
                    <textarea
                      rows={2}
                      value={item.description.fr}
                      onChange={(e) => {
                        const next = [...content.projects.digitalLab.items];
                        next[idx] = {
                          ...item,
                          description: { ...item.description, fr: e.target.value },
                        };
                        updateSection('projects', {
                          ...content.projects,
                          digitalLab: { ...content.projects.digitalLab, items: next },
                        });
                      }}
                      placeholder="Description (FR)"
                      className={inputClass}
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={item.screenshot}
                        onChange={(e) => {
                          const next = [...content.projects.digitalLab.items];
                          next[idx] = { ...item, screenshot: e.target.value };
                          updateSection('projects', {
                            ...content.projects,
                            digitalLab: { ...content.projects.digitalLab, items: next },
                          });
                        }}
                        placeholder="Capture d'écran (ex: assets/projet.webp)"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={item.link}
                        onChange={(e) => {
                          const next = [...content.projects.digitalLab.items];
                          next[idx] = { ...item, link: e.target.value };
                          updateSection('projects', {
                            ...content.projects,
                            digitalLab: { ...content.projects.digitalLab, items: next },
                          });
                        }}
                        placeholder="Lien éventuel (https://...)"
                        className={inputClass}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'sports' && (
              <div className="space-y-6">
                <div className="space-y-4 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                  <h3 className="text-lg font-semibold">Ultra-trail 2027 & Strava</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Course sélectionnée</label>
                      <input
                        type="text"
                        value={content.sports.nextChallenge.raceName}
                        onChange={(e) =>
                          updateSection('sports', {
                            ...content.sports,
                            nextChallenge: {
                              ...content.sports.nextChallenge,
                              raceName: e.target.value,
                            },
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Lien du profil Strava</label>
                      <input
                        type="url"
                        placeholder="https://www.strava.com/athletes/..."
                        value={content.sports.strava.url}
                        onChange={(e) =>
                          updateSection('sports', {
                            ...content.sports,
                            strava: { ...content.sports.strava, url: e.target.value },
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Distance</label>
                      <input
                        type="text"
                        value={content.sports.nextChallenge.distance}
                        onChange={(e) =>
                          updateSection('sports', {
                            ...content.sports,
                            nextChallenge: {
                              ...content.sports.nextChallenge,
                              distance: e.target.value,
                            },
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Dénivelé</label>
                      <input
                        type="text"
                        value={content.sports.nextChallenge.elevation}
                        onChange={(e) =>
                          updateSection('sports', {
                            ...content.sports,
                            nextChallenge: {
                              ...content.sports.nextChallenge,
                              elevation: e.target.value,
                            },
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Résultats sportifs</h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateSection('sports', {
                          ...content.sports,
                          results: [
                            ...content.sports.results,
                            {
                              id: `res-${Date.now()}`,
                              title: { fr: 'Nouvelle course', en: 'New race' },
                              distance: '',
                              time: '',
                              pace: '',
                              elevation: '',
                              date: '',
                              ranking: '',
                              photo: '',
                              story: { fr: '', en: '' },
                              stravaLink: '',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Ajouter un résultat</span>
                    </button>
                  </div>

                  {content.sports.results.map((res, idx) => (
                    <div key={res.id} className="space-y-3 rounded-xl bg-[#F5F5F7] p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">{res.title.fr}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSection('sports', {
                              ...content.sports,
                              results: content.sports.results.filter((r) => r.id !== res.id),
                            })
                          }
                          className="text-[#86868B] hover:text-[#1D1D1F]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <input
                          type="text"
                          value={res.title.fr}
                          onChange={(e) => {
                            const next = [...content.sports.results];
                            next[idx] = { ...res, title: { ...res.title, fr: e.target.value } };
                            updateSection('sports', { ...content.sports, results: next });
                          }}
                          placeholder="Nom / Résultat (FR)"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={res.distance}
                          onChange={(e) => {
                            const next = [...content.sports.results];
                            next[idx] = { ...res, distance: e.target.value };
                            updateSection('sports', { ...content.sports, results: next });
                          }}
                          placeholder="Distance"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={res.time}
                          onChange={(e) => {
                            const next = [...content.sports.results];
                            next[idx] = { ...res, time: e.target.value };
                            updateSection('sports', { ...content.sports, results: next });
                          }}
                          placeholder="Temps"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'travels' && (
              <div className="space-y-6 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Destinations</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('travels', {
                        ...content.travels,
                        destinations: [
                          ...content.travels.destinations,
                          {
                            id: `dest-${Date.now()}`,
                            featured: false,
                            aspect: 'landscape',
                            name: { fr: 'Nouvelle destination', en: 'New destination' },
                            subtitle: { fr: '', en: '' },
                            photo: '',
                            alt: { fr: '', en: '' },
                            story: { fr: '', en: '' },
                            gallery: [],
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Ajouter une destination</span>
                  </button>
                </div>

                {content.travels.destinations.map((dest, idx) => (
                  <div key={dest.id} className="space-y-3 rounded-xl bg-[#F5F5F7] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{dest.name.fr}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection('travels', {
                            ...content.travels,
                            destinations: content.travels.destinations.filter(
                              (d) => d.id !== dest.id
                            ),
                          })
                        }
                        className="text-[#86868B] hover:text-[#1D1D1F]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={dest.name.fr}
                        onChange={(e) => {
                          const next = [...content.travels.destinations];
                          next[idx] = { ...dest, name: { ...dest.name, fr: e.target.value } };
                          updateSection('travels', { ...content.travels, destinations: next });
                        }}
                        placeholder="Nom (FR)"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={dest.photo}
                        onChange={(e) => {
                          const next = [...content.travels.destinations];
                          next[idx] = { ...dest, photo: e.target.value };
                          updateSection('travels', { ...content.travels, destinations: next });
                        }}
                        placeholder="Photo (ex: assets/chine.webp)"
                        className={inputClass}
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={dest.story.fr}
                      onChange={(e) => {
                        const next = [...content.travels.destinations];
                        next[idx] = { ...dest, story: { ...dest.story, fr: e.target.value } };
                        updateSection('travels', { ...content.travels, destinations: next });
                      }}
                      placeholder="Récit (FR)"
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'ambitions' && (
              <div className="space-y-6 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <h3 className="text-lg font-semibold">Mes ambitions</h3>
                <div>
                  <label className={labelClass}>Texte (FR — paragraphes séparés par une ligne vide)</label>
                  <textarea
                    rows={10}
                    value={content.ambitions.paragraphs.fr.join('\n\n')}
                    onChange={(e) =>
                      updateSection('ambitions', {
                        ...content.ambitions,
                        paragraphs: {
                          ...content.ambitions.paragraphs,
                          fr: e.target.value.split(/\n{2,}/).filter(Boolean),
                        },
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Text (EN — paragraphs separated by blank line)</label>
                  <textarea
                    rows={10}
                    value={content.ambitions.paragraphs.en.join('\n\n')}
                    onChange={(e) =>
                      updateSection('ambitions', {
                        ...content.ambitions,
                        paragraphs: {
                          ...content.ambitions.paragraphs,
                          en: e.target.value.split(/\n{2,}/).filter(Boolean),
                        },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-4 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <h3 className="text-lg font-semibold">Contact & Liens</h3>
                <div>
                  <label className={labelClass}>E-mail</label>
                  <input
                    type="email"
                    value={content.contact.email}
                    onChange={(e) =>
                      updateSection('contact', { ...content.contact, email: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>URL LinkedIn (laisser vide si non défini)</label>
                  <input
                    type="url"
                    placeholder="https://www.linkedin.com/in/..."
                    value={content.contact.linkedinUrl}
                    onChange={(e) =>
                      updateSection('contact', {
                        ...content.contact,
                        linkedinUrl: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {activeTab === 'translations' && (
              <div className="space-y-4 rounded-2xl bg-[#FFFFFF] border border-[#D2D2D7]/70 p-6">
                <h3 className="text-lg font-semibold">Traductions FR / EN (JSON)</h3>
                <textarea
                  rows={22}
                  defaultValue={JSON.stringify(content.translations, null, 2)}
                  onChange={(e) => {
                    try {
                      const parsed = JSON.parse(e.target.value);
                      setRawJsonError(null);
                      updateSection('translations', parsed);
                    } catch {
                      setRawJsonError('JSON invalide — vérifiez la syntaxe avant d’exporter.');
                    }
                  }}
                  className={`${inputClass} font-mono text-xs`}
                />
                {rawJsonError && (
                  <p className="text-xs font-medium text-[#1D1D1F]">{rawJsonError}</p>
                )}
                <button
                  type="button"
                  onClick={() => updateSection('translations', DEFAULT_CONTENT.translations)}
                  className="text-xs font-medium text-[#86868B] underline hover:text-[#1D1D1F]"
                >
                  Restaurer les traductions par défaut
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
