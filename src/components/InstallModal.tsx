import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, ArrowRight, Chrome, Compass, Check, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Logo } from './Logo';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const InstallModal: React.FC<InstallModalProps> = ({ isOpen, onClose, language }) => {
  const [platform, setPlatform] = useState<'android' | 'ios'>('android');
  const t = TRANSLATIONS[language];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4">
        {/* Backdrop Tap to close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ y: '100%', opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0.5 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 p-5 text-white relative shrink-0">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-emerald-200 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center space-x-3.5 pr-8">
              <Logo size={48} variant="amber" />
              <div>
                <h3 className="text-base font-black tracking-tight text-white leading-tight">
                  {t.installPromptTitle}
                </h3>
                <span className="text-[10.5px] text-emerald-200 mt-1 block font-semibold leading-tight">
                  {language === 'te' 
                    ? 'స్మార్ట్‌ఫోన్‌లో ఒక్క క్లిక్‌తో ఓపెన్ చేయండి (PWA వెర్షన్)' 
                    : 'Add directly to your home screen as a light native app'}
                </span>
              </div>
            </div>
          </div>

          {/* Body Content Scrollable Area */}
          <div className="p-5 overflow-y-auto space-y-5">
            
            {/* Quick Benefits Grid */}
            <div className="bg-[#006A4E]/5 rounded-2xl p-4 border border-[#006A4E]/10 grid grid-cols-2 gap-3 text-center">
              <div className="flex flex-col items-center">
                <span className="bg-[#006A4E]/10 text-[#006A4E] p-1.5 rounded-full mb-1">
                  <Check size={14} className="stroke-[3px]" />
                </span>
                <span className="text-[10px] font-bold text-[#006A4E] uppercase tracking-wider block">
                  {language === 'te' ? 'ఆఫ్‌లైన్ సపోర్ట్' : 'Offline Mode'}
                </span>
                <span className="text-[9.5px] text-slate-500 mt-0.5 leading-tight">
                  {language === 'te' ? 'ఇంటర్నెట్ లేకుండా చూడండి' : 'Access schemes anytime'}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="bg-amber-500/10 text-[#FF9933] p-1.5 rounded-full mb-1">
                  <Smartphone size={14} className="stroke-[3px]" />
                </span>
                <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                  {language === 'te' ? 'కేవలం 1MB లోపు' : 'Ultra-Lightweight'}
                </span>
                <span className="text-[9.5px] text-slate-500 mt-0.5 leading-tight">
                  {language === 'te' ? 'ఫోన్ మెమొరీ సేవ్ అవుతుంది' : 'Saves battery & storage'}
                </span>
              </div>
            </div>

            {/* Platform Selector Tabs */}
            <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
              <button
                onClick={() => setPlatform('android')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  platform === 'android'
                    ? 'bg-white text-[#006A4E] shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Chrome size={14} />
                <span>Android (Chrome)</span>
              </button>
              <button
                onClick={() => setPlatform('ios')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  platform === 'ios'
                    ? 'bg-white text-[#006A4E] shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Compass size={14} />
                <span>Apple iOS (Safari)</span>
              </button>
            </div>

            {/* Platform instructions */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest flex items-center space-x-1.5">
                <span>{t.howToInstall}</span>
                <span className="text-[#FF9933] animate-pulse">●</span>
              </h4>

              {platform === 'android' ? (
                <div className="space-y-3.5">
                  <div className="space-y-2">
                    {t.androidInstallSteps.split('\n').map((step, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-700 font-medium">
                        <span className="bg-[#006A4E] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-normal">{step.substring(3)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Android Interactive visual mock */}
                  <div className="bg-slate-50 rounded-2xl border border-slate-200/60 p-3 relative overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2 text-[10px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Chrome size={10} /> chrome://ap-scheme-mitra
                      </span>
                      <span className="font-extrabold text-slate-600 tracking-widest">⋮</span>
                    </div>
                    <div className="bg-white rounded-lg p-2.5 shadow-xs border border-slate-150 relative">
                      <div className="absolute right-2 top-2 bg-amber-500/20 text-[#FF9933] text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 animate-bounce">
                        Tap here <ArrowRight size={8} />
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex items-center gap-2 text-slate-500">
                          <span className="w-3.5 h-3.5 rounded-full bg-slate-100 flex items-center justify-center text-[8px]">⬇</span>
                          <span>Downloads</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-800 font-bold bg-[#006A4E]/5 p-1 rounded border border-[#006A4E]/10">
                          <span className="w-3.5 h-3.5 rounded-full bg-[#006A4E]/20 text-[#006A4E] flex items-center justify-center text-[8px]">📱</span>
                          <span>{language === 'te' ? 'యాప్ ఇన్‌స్టాల్ చేయి (Install App)' : 'Install App / Add to Home'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500">
                          <span className="w-3.5 h-3.5 rounded-full bg-slate-100 flex items-center justify-center text-[8px]">⚙</span>
                          <span>Settings</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <div className="space-y-2">
                    {t.iosInstallSteps.split('\n').map((step, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-700 font-medium">
                        <span className="bg-[#006A4E] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-normal">{step.substring(3)}</span>
                      </div>
                    ))}
                  </div>

                  {/* iOS Interactive visual mock */}
                  <div className="bg-slate-50 rounded-2xl border border-slate-200/60 p-3 relative overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2 text-[10px] text-slate-400 font-mono">
                      <span>Safari Web Browser</span>
                      <span className="text-blue-500 font-bold">Done</span>
                    </div>
                    <div className="bg-white rounded-lg p-2.5 shadow-xs border border-slate-150 space-y-1 text-[11px] text-slate-800">
                      <div className="flex items-center justify-between p-1 hover:bg-slate-50 rounded">
                        <span>Copy Link</span>
                        <span className="text-slate-400">🔗</span>
                      </div>
                      <div className="flex items-center justify-between p-1 bg-[#006A4E]/5 rounded border border-[#006A4E]/10 font-bold">
                        <span>{language === 'te' ? 'హోమ్ స్క్రీన్‌కు చేర్చు (Add to Home Screen)' : 'Add to Home Screen'}</span>
                        <span className="text-[#006A4E]">➕</span>
                      </div>
                      <div className="flex items-center justify-between p-1 hover:bg-slate-50 rounded">
                        <span>Bookmark Page</span>
                        <span className="text-slate-400">⭐️</span>
                      </div>
                    </div>
                    {/* Floating Safari share arrow helper */}
                    <div className="mt-2 text-center text-[10px] text-slate-500 font-semibold flex items-center justify-center gap-1.5 bg-amber-500/10 p-1.5 rounded-lg border border-amber-500/20">
                      <span>Tap the share icon</span>
                      <span className="bg-white p-1 rounded shadow-xs border border-slate-200 text-blue-500 text-xs">⎋</span>
                      <span>at the bottom of your screen</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Actions Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-3 shrink-0">
            <button
              onClick={onClose}
              className="flex-1 bg-[#006A4E] text-white hover:bg-emerald-950 font-extrabold text-xs py-3.5 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <span>{t.gotIt}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
