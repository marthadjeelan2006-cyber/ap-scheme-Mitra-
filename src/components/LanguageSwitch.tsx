import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Globe } from 'lucide-react';

interface LanguageSwitchProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const LanguageSwitch: React.FC<LanguageSwitchProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  return (
    <div className="flex items-center space-x-1 bg-emerald-950/40 p-0.5 rounded-full border border-emerald-700/30">
      <button
        id="btn-lang-en"
        onClick={() => onLanguageChange('en')}
        className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
          currentLanguage === 'en'
            ? 'bg-amber-500 text-slate-900 shadow-md scale-105'
            : 'text-emerald-100 hover:text-white hover:bg-emerald-800/40'
        }`}
      >
        {TRANSLATIONS[currentLanguage].englishToggle}
      </button>
      <button
        id="btn-lang-te"
        onClick={() => onLanguageChange('te')}
        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 ${
          currentLanguage === 'te'
            ? 'bg-amber-500 text-slate-900 shadow-md scale-105'
            : 'text-emerald-100 hover:text-white hover:bg-emerald-800/40'
        }`}
      >
        {TRANSLATIONS[currentLanguage].teluguToggle}
      </button>
    </div>
  );
};
