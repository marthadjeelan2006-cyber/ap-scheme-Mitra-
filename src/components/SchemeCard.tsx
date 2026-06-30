import React from 'react';
import { Scheme, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  PiggyBank, 
  ChevronRight, 
  Bookmark, 
  HelpCircle, 
  ShieldCheck, 
  Share2
} from 'lucide-react';

interface SchemeCardProps {
  scheme: Scheme;
  language: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (scheme: Scheme) => void;
  onShare: (scheme: Scheme) => void;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({
  scheme,
  language,
  isSaved,
  onToggleSave,
  onSelect,
  onShare,
}) => {
  const t = TRANSLATIONS[language];

  // Helper to color-code scheme categories
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'farmers':
        return 'bg-amber-50 text-amber-800 border-amber-200/50';
      case 'women':
        return 'bg-pink-50 text-pink-800 border-pink-200/50';
      case 'students':
        return 'bg-blue-50 text-blue-800 border-blue-200/50';
      case 'citizens':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200/50';
      case 'youth':
        return 'bg-purple-50 text-purple-800 border-purple-200/50';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'farmers':
        return language === 'te' ? 'రైతు సాయం' : 'Farmers Support';
      case 'women':
        return language === 'te' ? 'మహిళా సాధికారత' : 'Women Empowerment';
      case 'students':
        return language === 'te' ? 'విద్యా భరోసా' : 'Student Education';
      case 'citizens':
        return language === 'te' ? 'వృద్ధులు & పౌరులు' : 'Senior Citizens';
      case 'youth':
        return language === 'te' ? 'యువత నైపుణ్యం' : 'Youth Benefits';
      default:
        return cat;
    }
  };

  return (
    <div
      id={`scheme-card-${scheme.id}`}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-700/20 transition-all duration-300 overflow-hidden flex flex-col justify-between group"
    >
      {/* Top Section */}
      <div className="p-4.5 space-y-3.5">
        
        {/* Row 1: Category Tag, Verification Tag, and Bookmarker button */}
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {scheme.categories.map((cat) => (
              <span
                key={cat}
                className={`text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider border ${getCategoryColor(cat)}`}
              >
                {getCategoryLabel(cat)}
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-1.5">
            <span className="flex items-center text-[9.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-sm">
              <ShieldCheck size={11} className="mr-0.5" />
              <span>{language === 'te' ? 'నిరూపితం' : 'Verified'}</span>
            </span>
            <button
              id={`btn-save-${scheme.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(scheme.id);
              }}
              className={`p-1.5 rounded-full hover:bg-slate-50 transition-all ${
                isSaved ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
              }`}
              title={isSaved ? t.unsaveScheme : t.saveScheme}
            >
              <Bookmark className="w-5 h-5" fill={isSaved ? "currentColor" : "none"} strokeWidth={2.3} />
            </button>
          </div>
        </div>

        {/* Row 2: Main Scheme Title */}
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-800 leading-snug group-hover:text-emerald-800 transition-colors">
            {scheme.names[language]}
          </h3>
          <p className="text-[11.5px] text-slate-500 leading-relaxed line-clamp-2">
            {scheme.description[language]}
          </p>
        </div>

        {/* Row 3: Bold Money Focus Display Accent */}
        <div className="bg-amber-500/5 rounded-xl p-3 border border-amber-500/10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-amber-500/10 p-1.5 rounded-full">
              <PiggyBank className="text-[#FF9933]" size={16} />
            </div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              {t.moneyFocusLabel}
            </span>
          </div>
          <span 
            id={`benefit-amount-${scheme.id}`} 
            className="text-lg font-black text-[#FF9933] font-sans tracking-tight"
          >
            {scheme.benefitsBrief[language]}
          </span>
        </div>

      </div>

      {/* Interactive Bottom Control Buttons */}
      <div className="bg-slate-50/70 p-3.5 border-t border-slate-100 flex items-center justify-between space-x-2">
        <button
          id={`btn-share-${scheme.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onShare(scheme);
          }}
          className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-emerald-800 hover:bg-slate-100 transition-all text-xs font-semibold"
        >
          <Share2 size={13} />
          <span>{language === 'te' ? 'షేర్' : 'Share'}</span>
        </button>

        <button
          id={`btn-select-${scheme.id}`}
          onClick={() => onSelect(scheme)}
          className="bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-emerald-800 transition-all shadow-xs flex items-center space-x-1 group-hover:translate-x-0.5"
        >
          <span>{t.readMore}</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};
