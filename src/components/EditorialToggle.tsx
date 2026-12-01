import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface EditorialToggleProps {
  isOpen: boolean;
  onClick: () => void;
  openLabel: string;
  closeLabel: string;
  variant?: 'light' | 'dark';
  controlsId?: string;
}

export const EditorialToggle: React.FC<EditorialToggleProps> = ({
  isOpen,
  onClick,
  openLabel,
  closeLabel,
  variant = 'light',
  controlsId,
}) => {
  const isDark = variant === 'dark';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      className={`group inline-flex min-h-[44px] items-center gap-3 rounded-full border px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        isDark
          ? 'border-[#86868B]/40 bg-[#1D1D1F] text-[#FFFFFF] hover:border-[#FFFFFF]/60 hover:bg-[#1D1D1F]/80 focus-visible:outline-[#FFFFFF]'
          : 'border-[#D2D2D7] bg-[#FFFFFF] text-[#1D1D1F] hover:border-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline-[#1D1D1F]'
      }`}
    >
      <span>{isOpen ? closeLabel : openLabel}</span>
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-200 ${
          isDark
            ? 'bg-[#FFFFFF]/10 text-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#080808]'
            : 'bg-[#F5F5F7] text-[#1D1D1F] group-hover:bg-[#1D1D1F] group-hover:text-[#FFFFFF]'
        }`}
      >
        {isOpen ? (
          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
        ) : (
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
        )}
      </span>
    </button>
  );
};
