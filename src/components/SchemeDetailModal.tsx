import React from 'react';
import { Scheme, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  HelpCircle, 
  Award, 
  BookOpen, 
  FileCheck, 
  ArrowRightLeft,
  CheckSquare
} from 'lucide-react';

interface SchemeDetailModalProps {
  scheme: Scheme | null;
  language: Language;
  onClose: () => void;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({
  scheme,
  language,
  onClose,
}) => {
  if (!scheme) return null;

  const t = TRANSLATIONS[language];

  return (
    <div
      id="scheme-detail-portal-modal"
      className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden py-1 border border-slate-100 flex flex-col max-h-[92vh] animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-950 text-white p-5 relative shrink-0">
          <button
            id="modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/40 text-slate-100 hover:bg-slate-900/60 transition-all border border-slate-700/20"
          >
            <X size={15} />
          </button>

          <div className="space-y-1.5 pr-8">
            <div className="flex flex-wrap gap-1.5">
              {scheme.categories.map((cat) => (
                <span key={cat} className="bg-amber-500/15 text-amber-300 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm border border-amber-500/30">
                  {cat}
                </span>
              ))}
            </div>
            
            <h2 className="text-base font-bold tracking-tight pr-2 leading-tight">
              {scheme.names[language]}
            </h2>
          </div>

          {/* Large money accent decoration banner */}
          <div className="mt-4 bg-amber-500 text-slate-950 rounded-2xl p-3.5 flex items-center justify-between border border-amber-400 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900">
              {t.moneyFocusLabel}
            </span>
            <span className="text-xl font-black tracking-tight font-sans">
              {scheme.benefitsBrief[language]}
            </span>
          </div>
        </div>

        {/* Scrollable details form */}
        <div className="p-5 overflow-y-auto space-y-5 divide-y divide-slate-100">
          
          {/* Section 1: Overview and Brief Description */}
          <div className="space-y-2 pt-1 first:pt-0">
            <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-widest flex items-center space-x-1.5">
              <Award size={13} />
              <span>What is this scheme?</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {scheme.description[language]}
            </p>
            <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-50 text-[11px] text-emerald-950 font-semibold italic">
              {scheme.benefitsDetail[language]}
            </div>
          </div>

          {/* Section 2: Eligibility Requirements (Tick box list style) */}
          <div className="space-y-3.5 pt-4">
            <h3 className="text-xs font-bold text-[#FF9933] uppercase tracking-widest flex items-center space-x-1.5">
              <CheckSquare size={13} />
              <span>{t.eligibleLabel}</span>
            </h3>
            <ul className="space-y-2">
              {scheme.eligibilityCriteria[language].map((bullet, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                  <CheckCircle2 className="text-emerald-700 shrink-0 mt-0.5" size={13} />
                  <span className="leading-normal">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Documents Required */}
          <div className="space-y-3.5 pt-4">
            <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-widest flex items-center space-x-1.5">
              <FileCheck size={13} />
              <span>{t.documentsLabel}</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {scheme.documentsRequired[language].map((doc, idx) => (
                <span
                  key={idx}
                  className="bg-slate-50 text-slate-700 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200/60 font-medium flex items-center space-x-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  <span>{doc}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Section 4: Deep steps details */}
          <div className="space-y-3.5 pt-4">
            <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-widest flex items-center space-x-1.5">
              <BookOpen size={13} />
              <span>{t.howToApplyLabel}</span>
            </h3>
            <ol className="space-y-3">
              {scheme.applySteps[language].map((step, idx) => (
                <li key={idx} className="flex space-x-2.5 text-xs text-slate-700">
                  <span className="bg-emerald-100 text-emerald-800 font-bold w-5 h-5 rounded-md flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-normal">{step}</span>
                </li>
              ))}
            </ol>
          </div>

        </div>

        {/* Action Bottom Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0 space-x-4">
          <button
            id="modal-footer-close"
            onClick={onClose}
            className="px-4 py-2.5 bg-white border border-slate-200 text-xs font-bold text-slate-600 rounded-xl hover:bg-slate-100 transition-all"
          >
            {t.close}
          </button>

          {scheme.officialPortal ? (
            <a
              id="official-portal-link"
              href={scheme.officialPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-emerald-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-emerald-800 transition-all flex items-center justify-center space-x-1.5 text-center shadow-xs"
            >
              <span>{t.officialWebsite}</span>
              <ExternalLink size={13} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};
