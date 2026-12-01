import React from 'react';
import { ArrowUp, ArrowUpRight, Download, Mail } from 'lucide-react';
import { useContent } from '../../lib/contentStore';
import { resolveAssetUrl } from '../../lib/utils';

interface FooterContactProps {
  onOpenEditor?: () => void;
}

export const FooterContact: React.FC<FooterContactProps> = ({ onOpenEditor }) => {
  const { content, ui } = useContent();
  const { contact, profile } = content;

  const hasLinkedin = Boolean(contact.linkedinUrl && contact.linkedinUrl.trim().length > 0);
  const hasCv = Boolean(profile.cvUrl && profile.cvUrl.trim().length > 0);
  const signatureDarkUrl = resolveAssetUrl(profile.signatureDark);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#080808] py-16 text-[#FFFFFF] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 border-b border-[#FFFFFF]/12 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <img
              src={signatureDarkUrl}
              alt={contact.fullName}
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain sm:h-12"
            />
            <p className="mt-5 text-xl font-semibold tracking-[-0.015em] text-[#FFFFFF] sm:text-2xl">
              {contact.fullName}
            </p>
            <p className="mt-1 text-sm text-[#86868B]">
              {profile.siteName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#080808] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F5F5F7]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>{contact.email}</span>
            </a>

            {hasLinkedin && (
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#86868B]/50 px-5 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:border-[#FFFFFF]"
              >
                <span>{ui.sections.contact.linkedinLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {hasCv && (
              <a
                href={resolveAssetUrl(profile.cvUrl)}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#86868B]/50 px-5 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:border-[#FFFFFF]"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>{ui.sections.contact.cvLabel}</span>
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#86868B]">
            {ui.sections.contact.note}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {import.meta.env.DEV && onOpenEditor && (
              <button
                type="button"
                onClick={onOpenEditor}
                className="min-h-[40px] rounded-full border border-[#86868B]/40 px-4 py-1.5 text-xs font-medium text-[#D2D2D7] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
              >
                Éditeur local (dev)
              </button>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#D2D2D7] transition-colors hover:text-[#FFFFFF]"
            >
              <span>{ui.actions.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
