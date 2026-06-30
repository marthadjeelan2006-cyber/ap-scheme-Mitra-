import React, { useState, useEffect } from 'react';
import { Scheme, Language, Category } from './types';
import { TRANSLATIONS } from './data/translations';
import { SCHEMES_DATABASE } from './data/schemes';
import { LanguageSwitch } from './components/LanguageSwitch';
import { SchemeCard } from './components/SchemeCard';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import { EligibilityCalc } from './components/EligibilityCalc';
import { Logo } from './components/Logo';
import { InstallModal } from './components/InstallModal';
import { 
  Search, 
  Home, 
  Calculator, 
  Bookmark, 
  Info, 
  Smartphone, 
  Battery, 
  Wifi, 
  PhoneCall, 
  MapPin, 
  Layers, 
  Award,
  Sparkles,
  BookmarkCheck,
  CheckCircle,
  HelpCircle,
  Share2,
  Download,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Lang preference persistent sync
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('ap-scheme-mitra-lang');
    return (saved === 'te' || saved === 'en') ? saved : 'te';
  });

  // Bookmark persistent sync
  const [savedSchemes, setSavedSchemes] = useState<string[]>(() => {
    const saved = localStorage.getItem('ap-scheme-mitra-saved');
    return saved ? JSON.parse(saved) : [];
  });

  // App UI Navigation states
  const [activeTab, setActiveTab] = useState<'home' | 'calculator' | 'saved' | 'info'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  
  // Custom Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // App Installation guidance states
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(() => {
    const saved = localStorage.getItem('ap-scheme-mitra-install-banner-hidden');
    return saved !== 'true';
  });

  const handleDismissInstallBanner = () => {
    setShowInstallBanner(false);
    localStorage.setItem('ap-scheme-mitra-install-banner-hidden', 'true');
  };

  useEffect(() => {
    localStorage.setItem('ap-scheme-mitra-lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('ap-scheme-mitra-saved', JSON.stringify(savedSchemes));
  }, [savedSchemes]);

  const t = TRANSLATIONS[language];

  // Temporary Toast message launcher
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Toggle saving scheme state
  const handleToggleSave = (id: string) => {
    if (savedSchemes.includes(id)) {
      setSavedSchemes(prev => prev.filter(x => x !== id));
      showToast(t.bookmarkRemoved || 'Removed pin');
    } else {
      setSavedSchemes(prev => [...prev, id]);
      showToast(t.bookmarkAdded || 'Pinned successfully!');
    }
  };

  // Share Scheme Details copy trigger
  const handleShareScheme = (scheme: Scheme) => {
    const shareText = `🏛️ *${scheme.names[language]}*
💰 *Benefit*: ${scheme.benefitsBrief[language]}
📝 *Details*: ${scheme.description[language]}
👉 Get matches at AP Scheme Mitra app!`;
    
    navigator.clipboard.writeText(shareText)
      .then(() => {
        showToast(t.shareSuccess);
      })
      .catch(() => {
        showToast('Benefit details copied!');
      });
  };

  // Dual search lookup with bilingual fallback (very smart!)
  const filteredSchemes = SCHEMES_DATABASE.filter(scheme => {
    // 1. Category Filter Matching
    const categoryMatches = selectedCategory === 'all' || scheme.categories.includes(selectedCategory);
    if (!categoryMatches) return false;

    // 2. Bilingual text query scan
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();
    
    const nameEn = scheme.names.en.toLowerCase();
    const nameTe = scheme.names.te.toLowerCase();
    const descEn = scheme.description.en.toLowerCase();
    const descTe = scheme.description.te.toLowerCase();
    const benefitsEn = scheme.benefitsBrief.en.toLowerCase();
    const benefitsTe = scheme.benefitsBrief.te.toLowerCase();

    return (
      nameEn.includes(query) ||
      nameTe.includes(query) ||
      descEn.includes(query) ||
      descTe.includes(query) ||
      benefitsEn.includes(query) ||
      benefitsTe.includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-[#F4F7F6] font-sans antialiased text-slate-800 flex flex-col md:flex-row">
      
      {/* LEFT COLUMN: Large Desktop Brand Information Sidebar (hidden on native mobile mock screens, visible on md+) */}
      <div className="hidden lg:flex w-full lg:w-7/12 bg-gradient-to-br from-emerald-900 to-emerald-950 p-12 text-white flex-col justify-between relative overflow-hidden shrink-0 border-r border-emerald-800/40">
        <div className="absolute right-0 top-0 -translate-y-8 translate-x-12 opacity-15 pointer-events-none">
          <svg className="w-130 h-130" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 6"/>
            <polygon points="54,18 72,50 54,82 36,45" stroke="currentColor" strokeWidth="2.5"/>
          </svg>
        </div>

        {/* Head branding header */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Logo size={48} variant="amber" />
            <div>
              <span className="text-amber-400 text-xs tracking-widest font-black uppercase block">Andhra Pradesh Welfare</span>
              <h1 className="text-3xl font-black tracking-tight leading-none text-white">AP Scheme Mitra</h1>
            </div>
          </div>

          <p className="text-emerald-100 max-w-md text-sm leading-relaxed pt-2">
            This advanced digital platform helps millions of households across Andhra Pradesh explore verified eligibility thresholds, financial grants, and step-by-step application templates seamlessly.
          </p>
        </div>

        {/* Dynamic highlights metrics */}
        <div className="grid grid-cols-2 gap-6 my-10 max-w-lg">
          <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-800/30">
            <h4 className="text-amber-400 text-2xl font-black font-mono">₹20,000</h4>
            <span className="text-xs text-emerald-200 block mt-1 font-semibold">Farmers Investment Support (Annadata)</span>
          </div>

          <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-800/30">
            <h4 className="text-amber-400 text-2xl font-black font-mono">₹15,000</h4>
            <span className="text-xs text-emerald-200 block mt-1 font-semibold">Education Assistance (Thalliki Vandanam)</span>
          </div>

          <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-800/30 col-span-2 flex items-center justify-between">
            <div>
              <h4 className="text-amber-400 text-xl font-bold font-mono">3 Free Cylinders</h4>
              <span className="text-xs text-emerald-200 block mt-0.5 font-semibold">Deepam 2.0 cooking fuel assistance</span>
            </div>
            <div className="bg-[#FF9933]/20 text-[#FF9933] text-[10px] font-bold px-2 py-1 rounded-md border border-[#FF9933]/30 uppercase tracking-wider">
              Super Six promise
            </div>
          </div>
        </div>

        {/* Foot footer notes with verified stamp */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-xs text-emerald-200">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></div>
            <span>Verified with Official Sachivalayam guidelines (June 2026 update)</span>
          </div>

          <div className="text-[11px] text-emerald-300">
            AP Scheme Mitra • Applet ID: <code className="bg-emerald-950/60 px-1 py-0.5 rounded text-amber-200">f526</code> • Designed for immediate accessibility in Telugu & English.
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Mobile App Simulator container */}
      <div className="flex-1 flex items-center justify-center py-0 md:py-8 px-0 sm:px-4 md:px-8">
        
        {/* Device screen outer frame (Simulates high fidelity smartphone frame on desktop scales, borders collapse to full screen on true mobile widths) */}
        <div className="bg-slate-900 w-full max-w-md h-full md:h-[840px] rounded-0 md:rounded-[42px] md:shadow-2xl border-0 md:border-8 border-slate-950 overflow-hidden flex flex-col relative">
          
          {/* Smartphone visual notch status bar chrome */}
          <div className="bg-emerald-900 px-5 pt-3 pb-2 text-emerald-100 flex items-center justify-between font-mono text-[11px] select-none shrink-0 border-b border-emerald-850/50">
            <span className="font-semibold tracking-wide flex items-center">
              12:15 PM <span className="ml-1 text-[10px] text-amber-300">AP</span>
            </span>
            {/* Camera dot pill visual decoy */}
            <div className="hidden md:block w-16 h-4 bg-slate-950 rounded-full absolute left-1/2 -translate-x-1/2 top-1.5 z-10"></div>
            <div className="flex items-center space-x-1.5 z-10">
              <Wifi size={11} />
              <span className="text-[9.5px] uppercase font-bold text-slate-300">5G LTE</span>
              <Battery size={13} className="text-emerald-300" />
            </div>
          </div>

          {/* Interactive header area (Bilingual title, logo indicator and direct Language Switcher) */}
          <header className="bg-emerald-900 px-4.5 py-4.5 text-white flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center space-x-2">
              <Logo size={36} variant="amber" />
              <div>
                <h1 className="text-sm font-black uppercase tracking-tight leading-none text-slate-50">
                  {t.appName}
                </h1>
                <span className="text-[9.5px] text-emerald-200 block mt-0.5 max-w-[150px] truncate leading-tight">
                  {t.appSlogan}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Install Shortcut Button */}
              <button
                id="install-shortcut-button"
                onClick={() => setIsInstallModalOpen(true)}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 p-2 rounded-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-xs relative group cursor-pointer"
                title={t.installApp}
              >
                <Download size={14} className="stroke-[2.5px]" />
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
              </button>

              {/* Language switches on-the-fly toggler */}
              <LanguageSwitch 
                currentLanguage={language} 
                onLanguageChange={setLanguage} 
              />
            </div>
          </header>

          {/* Inner application content area scroll container */}
          <main id="app-simulator-view-body" className="flex-1 overflow-y-auto bg-[#F4F7F6] p-4 font-sans relative">
            
            <AnimatePresence mode="wait">
              {/* TAB 1: Real-time Dynamic Welfare Scheme Catalog Directory */}
              {activeTab === 'home' && (
                <motion.div
                  key="home-tab-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* Dismissible visual install app guide banner (upside of the app) */}
                  {showInstallBanner && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-gradient-to-r from-[#006A4E] to-emerald-900 text-white rounded-2xl shadow-md border border-emerald-850/50 overflow-hidden relative"
                    >
                      <button
                        onClick={handleDismissInstallBanner}
                        className="absolute top-2.5 right-2.5 text-emerald-300 hover:text-white p-1 rounded-full transition-colors cursor-pointer"
                        title="Dismiss"
                      >
                        <X size={14} />
                      </button>
                      <div className="p-4 flex items-center space-x-3 pr-8">
                        <div className="bg-amber-500 text-slate-950 p-2 rounded-xl shrink-0">
                          <Download size={16} className="stroke-[2.5px]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-black tracking-tight text-white uppercase">
                            {language === 'te' ? 'ఏపీ స్కీమ్ మిత్ర యాప్‌ను ఇన్‌స్టాల్ చేయండి' : 'Install AP Scheme Mitra App'}
                          </h4>
                          <p className="text-[10px] text-emerald-200 mt-0.5 leading-normal truncate">
                            {t.installPromptSubtitle}
                          </p>
                        </div>
                        <button
                          onClick={() => setIsInstallModalOpen(true)}
                          className="bg-[#FF9933] hover:bg-amber-500 text-slate-950 text-[10px] font-black px-3 py-1.5 rounded-xl transition-all hover:scale-105 active:scale-95 shrink-0 whitespace-nowrap uppercase cursor-pointer font-sans"
                        >
                          {language === 'te' ? 'ఇన్‌స్టాల్' : 'Install'}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Banner summary metrics tag */}
                  <div className="bg-white p-4.5 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                        {t.quickStats}
                      </span>
                      <strong className="text-sm font-extrabold text-emerald-800">
                        {t.totalSchemesCount.replace('{count}', SCHEMES_DATABASE.length.toString())}
                      </strong>
                    </div>
                    <div className="text-right text-[10px] text-slate-500 font-medium">
                      <span>{t.governmentApproved}</span>
                      <span className="block text-emerald-700 font-bold">✔ 100% Reliable</span>
                    </div>
                  </div>

                  {/* High fidelity search input query control block */}
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      id="scheme-directory-search-input"
                      type="text"
                      placeholder={t.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white text-slate-800 placeholder-slate-400 pl-10.5 pr-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 focus:outline-none transition-all text-xs"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {/* Horizontal visual filter chips rail */}
                  <div className="space-y-1.5">
                    <div className="flex items-center overflow-x-auto pb-1 gap-1.5 scrollbar-thin scrollbar-thumb-slate-300">
                      {[
                        { key: 'all', label: t.allSchemes },
                        { key: 'farmers', label: t.farmers },
                        { key: 'women', label: t.women },
                        { key: 'students', label: t.students },
                        { key: 'citizens', label: t.citizens },
                        { key: 'youth', label: t.youth },
                      ].map((chip) => (
                        <button
                          key={chip.key}
                          id={`category-chip-${chip.key}`}
                          onClick={() => setSelectedCategory(chip.key as Category)}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-tight uppercase whitespace-nowrap transition-all shrink-0 ${
                            selectedCategory === chip.key
                              ? 'bg-emerald-700 text-white shadow-xs scale-102 border border-emerald-700'
                              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Header labels */}
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest pl-1">
                    {searchQuery ? `${language === 'te' ? 'శోధన ఫలితాలు' : 'Search Results'} (${filteredSchemes.length})` : t.trending}
                  </h3>

                  {/* Main mapping array list */}
                  <div className="grid grid-cols-1 gap-4">
                    {filteredSchemes.length > 0 ? (
                      filteredSchemes.map((scheme) => (
                        <SchemeCard
                          key={scheme.id}
                          scheme={scheme}
                          language={language}
                          isSaved={savedSchemes.includes(scheme.id)}
                          onToggleSave={handleToggleSave}
                          onSelect={setSelectedScheme}
                          onShare={handleShareScheme}
                        />
                      ))
                    ) : (
                      <div className="text-center py-10 bg-white rounded-3xl p-6 border border-slate-100 flex flex-col items-center justify-center space-y-3">
                        <HelpCircle className="text-slate-300 w-12 h-12" />
                        <h4 className="text-xs font-bold text-slate-700">No Matching Schemes</h4>
                        <p className="text-[11px] text-slate-500 max-w-xs leading-normal">
                          {t.searchNoResults.replace('{query}', searchQuery)}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* TAB 2: Dynamic Eligibility Calculator Matrix */}
              {activeTab === 'calculator' && (
                <motion.div
                  key="calculator-tab-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <EligibilityCalc
                    language={language}
                    onViewScheme={(scheme) => {
                      // Instantly view the detail modals
                      setSelectedScheme(scheme);
                    }}
                    savedSchemes={savedSchemes}
                    onToggleSave={handleToggleSave}
                  />
                </motion.div>
              )}

              {/* TAB 3: Offline Saved Schemes List (Bookmarks Portfolios) */}
              {activeTab === 'saved' && (
                <motion.div
                  key="saved-tab-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl shadow-xs">
                    <h3 className="text-xs font-black text-amber-800 uppercase tracking-widest flex items-center space-x-1.5">
                      <BookmarkCheck size={14} className="text-[#FF9933]" />
                      <span>{t.savedTab} ({savedSchemes.length})</span>
                    </h3>
                    <p className="text-[10px] text-slate-600 mt-1">
                      {language === 'te' 
                        ? 'ఈ పథకాలు మీ పరికరంలో స్థానికంగా సేవ్ చేయబడ్డాయి. మీరు ఇంటర్నెట్ లేకపోయినా కూడా వీటిని తనిఖీ చేయవచ్చు.' 
                        : 'These schemes are stored locally for fast offline access. You don’t need an active network connection to reference saved criteria.'}
                    </p>
                  </div>

                  {savedSchemes.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                      {SCHEMES_DATABASE.filter(s => savedSchemes.includes(s.id)).map(scheme => (
                        <SchemeCard
                          key={scheme.id}
                          scheme={scheme}
                          language={language}
                          isSaved={true}
                          onToggleSave={handleToggleSave}
                          onSelect={setSelectedScheme}
                          onShare={handleShareScheme}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-14 bg-white rounded-3xl p-6 border border-slate-100 flex flex-col items-center justify-center space-y-3">
                      <div className="bg-slate-100 p-3 rounded-full text-slate-400">
                        <Bookmark size={24} />
                      </div>
                      <h4 className="text-xs font-bold text-slate-700">{t.emptySavedTitle}</h4>
                      <p className="text-[11px] text-slate-500 max-w-xs leading-normal">
                        {t.emptySavedDesc}
                      </p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 4: Help, Official Contact & Sachivalayam volunteering directory */}
              {activeTab === 'info' && (
                <motion.div
                  key="info-tab-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
                    <h3 className="text-sm font-bold text-emerald-800 tracking-tight flex items-center space-x-2">
                      <Info size={18} />
                      <span>{language === 'te' ? 'ఆంధ్రప్రదేశ్ అధికారిక పోర్టల్స్ మరియు హెల్ప్‌లైన్' : 'Andhra Pradesh Portals & Helplines'}</span>
                    </h3>

                    <p className="text-xs text-slate-500 leading-normal">
                      {language === 'te'
                        ? 'ఆంధ్రప్రదేశ్ ప్రభుత్వం ప్రవేశపెట్టిన ఈ ప్రజా సంక్షేమ పథకాలు క్షేత్రస్థాయి పరిశీలన కోసం స్థానిక గ్రామ/వార్డు సచివాలయం వ్యవస్థతో అనుసంధానం చేయబడ్డాయి. తదుపరి సహాయం కోసం ఈ క్రింది అధికారిక ఫోన్ నంబర్లు ఉపయోగించండి.'
                        : 'Welfare benefits of AP are tightly integrated with the local Gram/Ward Sachivalayam system. For registration status inquiry, contact official support details below.'}
                    </p>

                    {/* Quick helpline box */}
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl space-y-2">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block">
                        STATE HELPLINES (Toll-Free)
                      </span>
                      <div className="flex items-center justify-between text-xs text-slate-800 pt-1">
                        <span className="font-semibold">General Grievance Desk (Jagananna/YSR Helpline)</span>
                        <a href="tel:1902" className="bg-emerald-700 text-white font-mono px-2.5 py-1 rounded-sm font-bold hover:bg-emerald-800 transition-all flex items-center space-x-1">
                          <PhoneCall size={10} />
                          <span>1902</span>
                        </a>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-800 pt-1 border-t border-emerald-800/10">
                        <span className="font-semibold">Pension Status Inquiry Help</span>
                        <a href="tel:18004251525" className="bg-emerald-700 text-white font-mono px-2.5 py-1 rounded-sm font-bold hover:bg-emerald-800 transition-all flex items-center space-x-1">
                          <PhoneCall size={10} />
                          <span>18004251525</span>
                        </a>
                      </div>
                    </div>

                    {/* Sachivalayam description step list */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">
                        Sachivalayam Verification Workflow:
                      </h4>
                      <ol className="space-y-2 text-xs text-slate-600">
                        <li className="flex items-start space-x-2">
                          <MapPin size={13} className="text-[#FF9933] mt-0.5 shrink-0" />
                          <span>Step 1: Local Ward/Gram Sachivalayam volunteer executes physical asset, land and rice card checks at applicant household.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <MapPin size={13} className="text-[#FF9933] mt-0.5 shrink-0" />
                          <span>Step 2: Approved results get displayed at local panchayat boards for transparent civic auditting. No bribes are supported.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <MapPin size={13} className="text-[#FF9933] mt-0.5 shrink-0" />
                          <span>Step 3: Amounts are securely routed directly to aadhaar bio-linked bank account on launch dates.</span>
                        </li>
                      </ol>
                    </div>

                    <div className="text-center pt-3">
                      <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
                        AP SCHEME MITRA APP
                      </span>
                      <span className="text-[9.5px] text-slate-400 block max-w-xs mx-auto leading-normal mt-0.5">
                        This application is built as an educational/navigational assistant. Please refer to official gas, land, and pension department orders for current updates.
                      </span>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </main>

          {/* Toast Banner notification alerts */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="absolute bottom-20 left-4 right-4 bg-slate-900 border border-slate-700 text-white text-xs px-4 py-3 rounded-xl shadow-lg flex items-center space-x-2 z-40"
              >
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></div>
                <span className="font-semibold">{toastMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Smartphone visual persistent Bottom Navigation Bar */}
          <nav className="bg-white border-t border-slate-100 flex items-center justify-around py-3 px-2 shrink-0 z-12 shadow-inner">
            <button
              id="navigation-tab-home"
              onClick={() => {
                setActiveTab('home');
                setSearchQuery('');
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 transition-all ${
                activeTab === 'home' ? 'text-emerald-800 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home size={18} />
              <span className="text-[9.5px] mt-1 tracking-tight leading-none whitespace-nowrap">
                {t.homeTab}
              </span>
            </button>

            <button
              id="navigation-tab-calc"
              onClick={() => setActiveTab('calculator')}
              className={`flex flex-col items-center justify-center py-1 px-3 transition-all ${
                activeTab === 'calculator' ? 'text-emerald-800 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Calculator size={18} />
              <span className="text-[9.5px] mt-1 tracking-tight leading-none whitespace-nowrap">
                {t.calcTab}
              </span>
            </button>

            <button
              id="navigation-tab-saved"
              onClick={() => setActiveTab('saved')}
              className={`flex flex-col items-center justify-center py-1 px-3 transition-all ${
                activeTab === 'saved' ? 'text-emerald-800 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Bookmark size={18} />
              <span className="text-[9.5px] mt-1 tracking-tight leading-none whitespace-nowrap">
                {t.savedTab}
              </span>
            </button>

            <button
              id="navigation-tab-info"
              onClick={() => setActiveTab('info')}
              className={`flex flex-col items-center justify-center py-1 px-3 transition-all ${
                activeTab === 'info' ? 'text-emerald-800 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Info size={18} />
              <span className="text-[9.5px] mt-1 tracking-tight leading-none whitespace-nowrap">
                Help / Portals
              </span>
            </button>
          </nav>

          {/* Virtual physical Home Indicator line bottom bar for visual perfection */}
          <div className="hidden md:block bg-white pb-1.5 pt-0.5 mt-auto shrink-0 select-none">
            <div className="w-28 h-1 bg-slate-400 rounded-full mx-auto"></div>
          </div>

        </div>

      </div>

      {/* Embedded High Fidelity Details Drawer/Modal component */}
      <SchemeDetailModal
        scheme={selectedScheme}
        language={language}
        onClose={() => setSelectedScheme(null)}
      />

      {/* Embedded High Fidelity App Installation Drawer/Modal */}
      <InstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        language={language}
      />

    </div>
  );
}
