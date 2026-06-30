import React, { useState, useMemo } from 'react';
import { Scheme, Language, UserEligibilityProfile } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { SCHEMES_DATABASE } from '../data/schemes';
import { 
  User, 
  Briefcase, 
  FileText, 
  CheckCircle, 
  Coins, 
  HelpCircle, 
  Sparkles, 
  ArrowRight,
  RotateCcw,
  Compass,
  Fingerprint,
  Search,
  AlertCircle,
  Check,
  UserCheck,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface EligibilityCalcProps {
  language: Language;
  onViewScheme: (scheme: Scheme) => void;
  savedSchemes: string[];
  onToggleSave: (id: string) => void;
}

export const evaluateEligibility = (scheme: Scheme, profile: UserEligibilityProfile): { eligible: boolean; estimatedValue: number } => {
  const { calculatorRules, id } = scheme;
  
  // Custom smart-matching calculations for high fidelity
  
  // 1. Thalliki Vandanam: Mother benefits if child (5-18) is in school, student or if applicant is female with active rice card
  if (id === 'thalliki-vandanam') {
    const isEligibleSchoolAge = profile.age >= 5 && profile.age <= 18;
    const isMotherOfChildren = profile.gender === 'female' && profile.age >= 22 && profile.age <= 60;
    const matchesOccupation = profile.occupation === 'student' || isMotherOfChildren;
    
    if ((isEligibleSchoolAge || isMotherOfChildren) && profile.hasRiceCard) {
      return { eligible: true, estimatedValue: 15000 };
    }
    return { eligible: false, estimatedValue: 0 };
  }

  // 2. NTR Bharosa Pension: Elderly (60+), or needy Widows (female, age > 30), or Disabled/Unemployed with rice card
  if (id === 'ntr-bharosa-pension') {
    const isElderly = profile.age >= 60;
    const isWidowOrNeedyFemale = profile.gender === 'female' && profile.age >= 35 && profile.hasRiceCard;
    const isNeedyUnemployed = profile.occupation === 'unemployed' && profile.hasRiceCard && profile.age >= 18;
    
    if ((isElderly || isWidowOrNeedyFemale || isNeedyUnemployed) && profile.hasRiceCard) {
      // Estimating monthly ₹3,000 over a year is ₹36,000
      return { eligible: true, estimatedValue: 36000 };
    }
    return { eligible: false, estimatedValue: 0 };
  }

  // 3. Annadata Sukhibhava: Must be a farmer AND own agricultural land
  if (id === 'annadata-sukhibhava') {
    if (profile.occupation === 'farmer' && profile.ownsLand) {
      return { eligible: true, estimatedValue: 20000 };
    }
    return { eligible: false, estimatedValue: 0 };
  }

  // 4. Stree Shakti Free Bus Travel: Female and other genders of transit age
  if (id === 'stree-shakti-bus') {
    if ((profile.gender === 'female' || profile.gender === 'other') && profile.age >= 10) {
      // Savings estimated around ₹2,500/mo * 12 = ₹30,000/year
      return { eligible: true, estimatedValue: 30000 };
    }
    return { eligible: false, estimatedValue: 0 };
  }

  // 5. Deepam 2.0: Must have white ration card and female/male of head of group age (18+)
  if (id === 'deepam-2') {
    if (profile.hasRiceCard && profile.age >= 18 && (profile.gender === 'female' || profile.gender === 'other' || profile.gender === 'male')) {
      // 3 free cylinders @ ~₹1,100 each = ₹3,300/year
      return { eligible: true, estimatedValue: 3300 };
    }
    return { eligible: false, estimatedValue: 0 };
  }

  // 6. Nirudyoga Ruthi Unemployed allowance: Unemployed, age 18-35, with white ration card
  if (id === 'nirudyoga-ruthi') {
    if (profile.occupation === 'unemployed' && profile.age >= 18 && profile.age <= 35 && profile.hasRiceCard) {
      // ₹3,000/month = ₹36,000/year
      return { eligible: true, estimatedValue: 36000 };
    }
    return { eligible: false, estimatedValue: 0 };
  }

  // Fallback to strict parameters matching in base DB
  if (calculatorRules.requiresRiceCard && !profile.hasRiceCard) return { eligible: false, estimatedValue: 0 };
  if (calculatorRules.requiresLandOwnership && !profile.ownsLand) return { eligible: false, estimatedValue: 0 };
  if (calculatorRules.minAge !== undefined && profile.age < calculatorRules.minAge) return { eligible: false, estimatedValue: 0 };
  if (calculatorRules.maxAge !== undefined && profile.age > calculatorRules.maxAge) return { eligible: false, estimatedValue: 0 };
  if (!calculatorRules.gendersAllowed.includes(profile.gender)) return { eligible: false, estimatedValue: 0 };
  
  return { eligible: true, estimatedValue: 5000 }; // General default
};

// High-Fidelity Mock Aadhaar Profiles for State Hub simulation
const DEMO_AADHAAR_PROFILES = [
  {
    aadhar: '1111-2222-3333',
    name: 'Malla Lakshmi Devi',
    age: 34,
    gender: 'female' as const,
    occupation: 'self_employed' as const,
    hasRiceCard: true,
    ownsLand: false,
    district: 'Guntur',
    rationNo: 'WAP283920392',
    familyIncome: '₹62,000 / Year',
    landArea: 'None (Landless Artisan)',
    villageSachivalayam: 'Mangalagiri Secretariat Code-4921'
  },
  {
    aadhar: '4444-5555-6666',
    name: 'Venkateswarlu Naidu',
    age: 52,
    gender: 'male' as const,
    occupation: 'farmer' as const,
    hasRiceCard: true,
    ownsLand: true,
    district: 'NTR District',
    rationNo: 'WAP392810392',
    familyIncome: '₹84,000 / Year',
    landArea: '2.4 Acres (Dry Land)',
    villageSachivalayam: 'Kanchikacherla Secretariat Code-4109'
  },
  {
    aadhar: '7777-8888-9999',
    name: 'Priya Mohan',
    age: 20,
    gender: 'female' as const,
    occupation: 'student' as const,
    hasRiceCard: true,
    ownsLand: false,
    district: 'Visakhapatnam',
    rationNo: 'WAP938210381',
    familyIncome: '₹55,000 / Year',
    landArea: 'None',
    villageSachivalayam: 'Gajuwaka Secretariat Code-4501'
  },
  {
    aadhar: '1234-5678-9012',
    name: 'Ramanuja Chary',
    age: 67,
    gender: 'male' as const,
    occupation: 'any' as const,
    hasRiceCard: true,
    ownsLand: false,
    district: 'Tirupati',
    rationNo: 'WAP483920192',
    familyIncome: '₹36,000 / Year',
    landArea: 'None',
    villageSachivalayam: 'Srikalahasti Secretariat Code-4230'
  }
];

const generateDeterministicProfile = (aadhar: string) => {
  const clean = aadhar.replace(/\D/g, '').slice(0, 12);
  if (clean.length !== 12) return null;
  
  const sum = clean.split('').reduce((acc, digit) => acc + parseInt(digit), 0);
  const lastDigit = parseInt(clean[11]) || 2;
  
  const age = 18 + (sum % 68); // 18 to 85
  
  const genders: ('male' | 'female' | 'other')[] = ['female', 'male', 'female', 'other'];
  const gender = genders[sum % genders.length];
  
  const occupations: ('farmer' | 'student' | 'unemployed' | 'salaried' | 'self_employed' | 'any')[] = [
    'farmer', 'student', 'unemployed', 'self_employed', 'salaried', 'any'
  ];
  let occupation = occupations[sum % occupations.length];
  if (age < 22 && sum % 2 === 0) {
    occupation = 'student';
  } else if (age > 60) {
    occupation = 'any';
  }
  
  const hasRiceCard = (sum % 10) < 8; // 80% chance
  const ownsLand = (sum % 10) < 4; // 40% chance
  
  const maleNames = [
    'Srinivasa Rao', 'Satish Kumar', 'Ravi Prasad', 'Nageswara Rao', 'Chandra Sekhar',
    'Subba Rao', 'Ramana Murthy', 'Anji Babu', 'Gopala Krishna', 'Lokesh Naidu'
  ];
  const femaleNames = [
    'Satyavathi Amma', 'Kanakadurga', 'Ramanamma', 'Sireesha', 'Anuradha',
    'Vijayalakshmi', 'Padmavathi', 'Bhavani', 'Durga Bhavani', 'Saritha'
  ];
  const otherNames = ['Sai Krishna', 'Latha', 'Shanthi', 'Aruna'];
  
  let name = '';
  const charOfDigit = (digit: number) => String.fromCharCode(65 + digit);
  if (gender === 'male') {
    name = maleNames[sum % maleNames.length] + ' ' + charOfDigit(lastDigit) + '.';
  } else if (gender === 'female') {
    name = femaleNames[sum % femaleNames.length] + ' ' + charOfDigit(lastDigit) + '.';
  } else {
    name = otherNames[sum % otherNames.length];
  }
  
  const districts = ['NTR', 'Guntur', 'Visakhapatnam', 'Tirupati', 'Krishna', 'Kurnool', 'Nellore', 'Anantapur'];
  const district = districts[sum % districts.length];
  
  const rationNo = `WAP${20000000 + (sum * 14829)}`;
  const villageSachivalayam = `${district} Secretariat Code-${4000 + sum}`;
  const landArea = ownsLand ? `${(1.2 + (sum % 5) * 0.7).toFixed(1)} Acres` : 'None';
  const familyIncome = `₹${(48000 + (sum % 15) * 8000).toLocaleString('en-IN')} / Year`;

  return {
    aadhar,
    name,
    age,
    gender,
    occupation,
    hasRiceCard,
    ownsLand,
    district,
    rationNo,
    villageSachivalayam,
    landArea,
    familyIncome
  };
};

export const EligibilityCalc: React.FC<EligibilityCalcProps> = ({
  language,
  onViewScheme,
  savedSchemes,
  onToggleSave,
}) => {
  const t = TRANSLATIONS[language];

  // Mode Selection: manual questionnaire OR aadhaar lookup
  const [calcMode, setCalcMode] = useState<'manual' | 'aadhar'>('manual');

  // Aadhaar States
  const [aadharInput, setAadharInput] = useState<string>('');
  const [isSearchingAadhar, setIsSearchingAadhar] = useState<boolean>(false);
  const [aadharError, setAadharError] = useState<string | null>(null);
  const [verifiedAadharProfile, setVerifiedAadharProfile] = useState<any | null>(null);

  // Questionnaire profile state
  const [profile, setProfile] = useState<UserEligibilityProfile>({
    age: 28,
    gender: 'female',
    occupation: 'unemployed',
    hasRiceCard: true,
    ownsLand: false,
  });

  const [activeStep, setActiveStep] = useState<number>(0);
  const [hasCalculated, setHasCalculated] = useState<boolean>(true); // Real-time is cleaner, keeping it permanently computed is amazing!

  // Dynamic values based on inputs
  const results = useMemo(() => {
    const qualified: { scheme: Scheme; value: number }[] = [];
    let totalAssistance = 0;

    SCHEMES_DATABASE.forEach((scheme) => {
      const evaluation = evaluateEligibility(scheme, profile);
      if (evaluation.eligible) {
        qualified.push({ scheme, value: evaluation.estimatedValue });
        totalAssistance += evaluation.estimatedValue;
      }
    });

    return {
      items: qualified,
      totalValue: totalAssistance,
    };
  }, [profile]);

  const handleReset = () => {
    setProfile({
      age: 28,
      gender: 'female',
      occupation: 'unemployed',
      hasRiceCard: true,
      ownsLand: false,
    });
    setActiveStep(0);
    setVerifiedAadharProfile(null);
    setAadharInput('');
    setAadharError(null);
  };

  const formatAndSetAadhar = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 12);
    let formatted = '';
    for (let i = 0; i < clean.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += '-';
      formatted += clean[i];
    }
    setAadharInput(formatted);
  };

  const handleAadharVerify = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAadharError(null);
    setVerifiedAadharProfile(null);
    
    const clean = aadharInput.replace(/\D/g, '');
    if (clean.length !== 12) {
      setAadharError(t.aadharValidError);
      return;
    }
    
    setIsSearchingAadhar(true);
    
    setTimeout(() => {
      const formatted = `${clean.slice(0, 4)}-${clean.slice(4, 8)}-${clean.slice(8, 12)}`;
      const foundDemo = DEMO_AADHAAR_PROFILES.find(p => p.aadhar === formatted || p.aadhar.replace(/\D/g, '') === clean);
      
      let finalProfile;
      if (foundDemo) {
        finalProfile = foundDemo;
      } else {
        finalProfile = generateDeterministicProfile(clean);
      }
      
      setIsSearchingAadhar(false);
      setVerifiedAadharProfile(finalProfile);
      
      if (finalProfile) {
        setProfile({
          age: finalProfile.age,
          gender: finalProfile.gender,
          occupation: finalProfile.occupation,
          hasRiceCard: finalProfile.hasRiceCard,
          ownsLand: finalProfile.ownsLand,
        });
      }
    }, 1200);
  };

  const selectDemoAadhar = (aadharNo: string) => {
    setAadharInput(aadharNo);
    setAadharError(null);
    setVerifiedAadharProfile(null);
    setIsSearchingAadhar(true);
    
    setTimeout(() => {
      const clean = aadharNo.replace(/\D/g, '');
      const foundDemo = DEMO_AADHAAR_PROFILES.find(p => p.aadhar === aadharNo || p.aadhar.replace(/\D/g, '') === clean);
      setIsSearchingAadhar(false);
      setVerifiedAadharProfile(foundDemo);
      if (foundDemo) {
        setProfile({
          age: foundDemo.age,
          gender: foundDemo.gender,
          occupation: foundDemo.occupation,
          hasRiceCard: foundDemo.hasRiceCard,
          ownsLand: foundDemo.ownsLand,
        });
      }
    }, 1000);
  };

  return (
    <div id="eligibility-calc-container" className="space-y-6">
      {/* Intro Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white p-5 rounded-2xl shadow-md relative overflow-hidden border border-emerald-700/30">
        <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 text-emerald-700/20 pointer-events-none">
          <Coins size={160} />
        </div>
        <div className="relative z-10">
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2 border border-amber-500/30">
            <Sparkles size={12} />
            <span>Interactive Tool</span>
          </span>
          <h2 className="text-xl font-bold tracking-tight">{t.calcTitle}</h2>
          <p className="text-emerald-100 text-xs mt-1 leading-relaxed max-w-md">
            {t.calcSubtitle}
          </p>
        </div>
      </div>

      {/* Mode Navigation Tabs */}
      <div className="flex bg-slate-100 rounded-2xl p-1 gap-1 border border-slate-200/50 shrink-0">
        <button
          onClick={() => setCalcMode('manual')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
            calcMode === 'manual'
              ? 'bg-white text-emerald-800 shadow-sm'
              : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
          }`}
        >
          <UserCheck size={14} className="stroke-[2.5px]" />
          <span>{language === 'te' ? 'మాన్యువల్ అర్హత తనిఖీ' : 'Manual Eligibility Check'}</span>
        </button>
        <button
          onClick={() => setCalcMode('aadhar')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
            calcMode === 'aadhar'
              ? 'bg-white text-emerald-800 shadow-sm'
              : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
          }`}
        >
          <Fingerprint size={14} className="stroke-[2.5px]" />
          <span>{t.aadharTabTitle}</span>
        </button>
      </div>

      {calcMode === 'manual' ? (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          
          {/* Step inputs */}
          <div className="space-y-5">
            {/* Question 1: Age */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-slate-800">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-mono mr-2">1</span>
                {t.ageLabel}
              </label>
              <div className="flex items-center space-x-4 bg-emerald-50/40 p-3 rounded-xl border border-emerald-100/30">
                <input
                  id="age-range"
                  type="range"
                  min="5"
                  max="85"
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                  className="w-full accent-emerald-700 h-2 rounded-lg cursor-pointer bg-slate-200"
                />
                <div className="flex items-center bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-bold font-mono tracking-wide text-sm whitespace-nowrap">
                  {profile.age} Yrs
                </div>
              </div>
              {/* Fast touch-age tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[12, 22, 32, 62].map((tagAge) => (
                  <button
                    key={tagAge}
                    onClick={() => setProfile({ ...profile, age: tagAge })}
                    className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all ${
                      profile.age === tagAge
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {tagAge === 12 ? 'School Kid (12)' : tagAge === 22 ? 'Unemployed Youth (22)' : tagAge === 32 ? 'Adult Fam (32)' : 'Senior Citizen (62)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2: Gender */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-slate-800">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-mono mr-2">2</span>
                {t.genderLabel}
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { key: 'female', label: t.gender_female },
                  { key: 'male', label: t.gender_male },
                  { key: 'other', label: t.gender_other },
                ].map((genderCard) => (
                  <button
                    key={genderCard.key}
                    id={`gender-opt-${genderCard.key}`}
                    onClick={() => setProfile({ ...profile, gender: genderCard.key as any })}
                    className={`py-3 px-2 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                      profile.gender === genderCard.key
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm scale-[1.02]'
                        : 'bg-slate-50 text-slate-600 border-slate-200/70 hover:bg-slate-100'
                    }`}
                  >
                    <User className="mx-auto mb-1 opacity-70" size={16} />
                    {genderCard.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 3: Occupation */}
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-slate-800">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-mono mr-2">3</span>
                {t.occupationLabel}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { key: 'farmer', label: t.occ_farmer },
                  { key: 'student', label: t.occ_student },
                  { key: 'unemployed', label: t.occ_unemployed },
                  { key: 'self_employed', label: t.occ_self_employed },
                  { key: 'salaried', label: t.occ_salaried },
                  { key: 'any', label: t.occ_any },
                ].map((occ) => (
                  <button
                    key={occ.key}
                    id={`occ-opt-${occ.key}`}
                    onClick={() => setProfile({ ...profile, occupation: occ.key as any })}
                    className={`py-2.5 px-3 rounded-xl text-left text-xs transition-all border flex items-center space-x-2 cursor-pointer ${
                      profile.occupation === occ.key
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Briefcase size={14} className="text-emerald-700 shrink-0" />
                    <span className="truncate">{occ.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Question 4 & 5: Toggle Switches */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Rice Card Selector */}
              <div className="p-3.5 rounded-xl border border-slate-150 bg-slate-50/50 flex flex-col justify-between space-y-2">
                <div className="flex items-start space-x-2">
                  <FileText className="text-emerald-700 mt-0.5" size={16} />
                  <span className="text-[12px] font-medium text-slate-700 leading-snug">
                    {t.riceCardLabel}
                  </span>
                </div>
                <div className="flex items-center space-x-2 self-end pt-1">
                  <button
                    id="rice-card-yes"
                    onClick={() => setProfile({ ...profile, hasRiceCard: true })}
                    className={`px-3.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      profile.hasRiceCard
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    id="rice-card-no"
                    onClick={() => setProfile({ ...profile, hasRiceCard: false })}
                    className={`px-3.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      !profile.hasRiceCard
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>

              {/* Land Ownership Selector */}
              <div className="p-3.5 rounded-xl border border-slate-150 bg-slate-50/50 flex flex-col justify-between space-y-2">
                <div className="flex items-start space-x-2">
                  <Compass className="text-emerald-700 mt-0.5" size={16} />
                  <span className="text-[12px] font-medium text-slate-700 leading-snug">
                    {t.landLabel}
                  </span>
                </div>
                <div className="flex items-center space-x-2 self-end pt-1">
                  <button
                    id="land-yes"
                    onClick={() => setProfile({ ...profile, ownsLand: true })}
                    className={`px-3.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      profile.ownsLand
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    id="land-no"
                    onClick={() => setProfile({ ...profile, ownsLand: false })}
                    className={`px-3.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      !profile.ownsLand
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Action Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              id="btn-calc-reset"
              onClick={handleReset}
              className="flex items-center space-x-1 px-3 py-2 text-xs font-medium text-slate-500 hover:text-emerald-800 transition-all cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>{t.resetButton}</span>
            </button>
            
            <div className="text-[11px] text-slate-400 italic">
              *Real-time dynamic results
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
            <div className="bg-amber-500/10 text-[#FF9933] p-2.5 rounded-xl">
              <Fingerprint size={24} className="stroke-[2px]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">
                {language === 'te' ? 'ఆధార్ ఇ-కెవైసి సేవల కేంద్రం' : 'AP Government e-KYC Hub'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {language === 'te' ? 'ఆధార్ ద్వారా లబ్ధిదారుల వివరాలు & అర్హతలు' : 'Verify authentic resident details & welfare eligibility'}
              </p>
            </div>
          </div>

          <form onSubmit={handleAadharVerify} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                {t.aadharInputLabel}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={aadharInput}
                  onChange={(e) => formatAndSetAadhar(e.target.value)}
                  placeholder={t.aadharPlaceholder}
                  className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:bg-white font-mono text-sm tracking-widest font-black transition-all"
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Fingerprint size={16} />
                </div>
              </div>
              {aadharError && (
                <p className="text-xs text-red-500 font-bold flex items-center gap-1">
                  <AlertCircle size={12} /> {aadharError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSearchingAadhar}
              className="w-full bg-[#006A4E] hover:bg-emerald-900 disabled:bg-slate-300 text-white font-extrabold text-xs py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center space-x-2 cursor-pointer"
            >
              {isSearchingAadhar ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>{t.aadharSearching}</span>
                </>
              ) : (
                <>
                  <Search size={14} className="stroke-[2.5px]" />
                  <span>{t.aadharVerifyBtn}</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo selection list */}
          <div className="pt-2">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2">
              {t.demoNumbersLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_AADHAAR_PROFILES.map((dp) => (
                <button
                  key={dp.aadhar}
                  onClick={() => selectDemoAadhar(dp.aadhar)}
                  className={`p-2 rounded-xl text-left border text-[11px] transition-all cursor-pointer ${
                    aadharInput === dp.aadhar
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-950 font-bold shadow-xs'
                      : 'border-slate-200/80 bg-slate-50 hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <div className="font-bold line-clamp-1 text-slate-800">{dp.name}</div>
                  <div className="font-mono text-[9px] text-slate-400 mt-0.5">{dp.aadhar}</div>
                </button>
              ))}
            </div>
          </div>

          {/* e-KYC verified results screen */}
          {verifiedAadharProfile && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 bg-gradient-to-br from-emerald-50/50 to-emerald-100/10 border border-emerald-600/20 rounded-2xl overflow-hidden shadow-xs text-left"
            >
              {/* Card Ribbon header */}
              <div className="bg-[#006A4E] text-white px-4 py-2.5 text-[10px] font-black uppercase tracking-wider flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={12} className="text-amber-400 stroke-[3px]" />
                  {t.aadharResultTitle}
                </span>
                <span className="bg-emerald-900/40 px-2 py-0.5 rounded text-emerald-100 font-extrabold">e-KYC LIVE</span>
              </div>

              {/* Citizen Information layout */}
              <div className="p-4.5 space-y-3.5">
                {/* Full name & Badge */}
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">{t.citizenName}</span>
                    <strong className="text-slate-800 text-sm font-black">{verifiedAadharProfile.name}</strong>
                  </div>
                  <div className="bg-emerald-700/10 text-[#006A4E] text-[10px] font-extrabold px-2.5 py-1 rounded-lg border border-emerald-700/10 flex items-center gap-1 shrink-0">
                    <UserCheck size={12} />
                    <span>{t.citizenVerifiedLabel}</span>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">{t.ageGender}</span>
                    <span className="text-slate-700 font-bold mt-0.5 block">
                      {verifiedAadharProfile.age} Yrs, {verifiedAadharProfile.gender === 'female' ? t.gender_female : verifiedAadharProfile.gender === 'male' ? t.gender_male : t.gender_other}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">{t.occupTitle}</span>
                    <span className="text-slate-700 font-bold mt-0.5 block capitalize">
                      {verifiedAadharProfile.occupation === 'farmer' ? t.occ_farmer : verifiedAadharProfile.occupation === 'student' ? t.occ_student : verifiedAadharProfile.occupation === 'unemployed' ? t.occ_unemployed : verifiedAadharProfile.occupation === 'self_employed' ? t.occ_self_employed : verifiedAadharProfile.occupation === 'salaried' ? t.occ_salaried : t.occ_any}
                    </span>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* Wet/Dry Land and Rice card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-white p-3 rounded-xl border border-slate-150">
                    <span className="text-[9px] text-slate-400 uppercase font-bold block mb-1">{t.riceCardStatus}</span>
                    <div className="flex items-center space-x-1.5">
                      {verifiedAadharProfile.hasRiceCard ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span className="text-[10.5px] font-bold text-slate-700">{t.aadharHasRiceCard}</span>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                          <span className="text-[10.5px] font-medium text-slate-500">{t.aadharNoRiceCard}</span>
                        </>
                      )}
                    </div>
                    <div className="text-[9px] text-slate-400 font-mono mt-1">Ration No: {verifiedAadharProfile.rationNo}</div>
                    <div className="text-[9px] text-slate-400 mt-0.5">Family Income: {verifiedAadharProfile.familyIncome}</div>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-150">
                    <span className="text-[9px] text-slate-400 uppercase font-bold block mb-1">{t.landStatus}</span>
                    <div className="flex items-center space-x-1.5">
                      {verifiedAadharProfile.ownsLand ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-amber-500" />
                          <span className="text-[10.5px] font-bold text-slate-700">{t.aadharHasLand}</span>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 rounded-full bg-slate-300" />
                          <span className="text-[10.5px] font-medium text-slate-500">{t.aadharNoLand}</span>
                        </>
                      )}
                    </div>
                    <div className="text-[9.5px] text-slate-500 font-medium mt-1">Land Area: {verifiedAadharProfile.landArea}</div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* Village Secretariat and Transfer Profile CTA */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-[10.5px] pt-1">
                  <div className="flex items-center space-x-1.5 text-slate-500">
                    <MapPin size={12} className="text-[#006A4E] shrink-0" />
                    <span className="font-medium">Sachivalayam: {verifiedAadharProfile.villageSachivalayam}</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      setCalcMode('manual');
                      setActiveStep(0);
                    }}
                    className="bg-[#FF9933] hover:bg-amber-500 text-slate-950 font-black px-3.5 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs whitespace-nowrap self-end uppercase text-[10px]"
                  >
                    <span>{t.autoFillBtn}</span>
                    <ArrowRight size={10} className="stroke-[2.5px]" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Dynamic Report Section (Big Money Badge & Eligible Items list) */}
      <div className="space-y-4">
        {results.items.length > 0 ? (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between shadow-xs">
            <div className="space-y-1">
              <div className="text-xs font-bold text-amber-800 tracking-wider uppercase">
                {t.totalSavingsLabel}
              </div>
              <div className="text-2xl font-black text-[#FF9933] font-sans">
                ₹{results.totalValue.toLocaleString('en-IN')} <span className="text-xs text-slate-500 font-normal">/ Year</span>
              </div>
            </div>
            <div className="bg-amber-500 text-slate-950 text-xs px-3 py-1.5 rounded-xl font-bold border border-amber-400 flex items-center space-x-1">
              <span>{results.items.length} Schemes</span>
            </div>
          </div>
        ) : null}

        {/* Dynamic header banner of results */}
        <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-1.5 px-1">
          <CheckCircle className="text-emerald-700" size={16} />
          <span>
            {results.items.length > 0
              ? t.resultsBannerEligible.replace('{count}', results.items.length.toString())
              : t.resultsBannerNone}
          </span>
        </h3>

        {/* Rendered matching scheme boxes */}
        <div className="grid grid-cols-1 gap-3.5">
          {results.items.map(({ scheme, value }) => {
            const isSaved = savedSchemes.includes(scheme.id);
            return (
              <div
                key={scheme.id}
                id={`calc-result-card-${scheme.id}`}
                className="bg-white p-4.5 rounded-2xl border border-emerald-700/10 shadow-xs hover:border-emerald-700/30 transition-all flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between space-x-3">
                  <div>
                    {/* Categories tag */}
                    <div className="flex flex-wrap gap-1 mb-1.5">
                      {scheme.categories.map((cat) => (
                        <span
                          key={cat}
                          className="bg-emerald-50 text-emerald-800 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border border-emerald-100/40"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-xs font-bold text-slate-800 line-clamp-1">
                      {scheme.names[language]}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-normal">
                      {scheme.description[language]}
                    </p>
                  </div>

                  {/* Money Badge */}
                  <div className="text-right shrink-0">
                    <span className="text-[10px] block font-semibold text-slate-400 uppercase tracking-widest leading-none mb-0.5">
                      BENEFIT
                    </span>
                    <span className="text-sm font-extrabold text-[#FF9933] bg-[#FF9933]/10 px-2.5 py-1 rounded-lg border border-[#FF9933]/10 tracking-tight block">
                      {scheme.benefitsBrief[language]}
                    </span>
                  </div>
                </div>

                {/* Micro Details inside calculator lists */}
                <div className="bg-slate-50/50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Calculator Estimate:</span>
                  <strong className="text-emerald-800 font-mono">
                    ₹{value.toLocaleString('en-IN')}/year savings
                  </strong>
                </div>

                <div className="flex items-center space-x-2 pt-1.5 border-t border-slate-50">
                  <button
                    onClick={() => onViewScheme(scheme)}
                    className="flex-1 bg-emerald-700 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-emerald-800 transition-all flex items-center justify-center space-x-1"
                  >
                    <span>{t.homeTab}</span>
                    <ArrowRight size={12} />
                  </button>
                  <button
                    onClick={() => onToggleSave(scheme.id)}
                    className={`p-2.5 rounded-xl border transition-all ${
                      isSaved
                        ? 'bg-amber-500/10 border-amber-300 text-amber-700'
                        : 'border-slate-250 text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill={isSaved ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4.5 h-4.5"
                    >
                      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust disclaimer */}
      <p className="text-[10px] text-slate-400 text-center px-4 leading-normal mt-6 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
        <HelpCircle className="inline mr-1 text-slate-400 shrink-0" size={10} />
        {t.calculatorNote}
      </p>
    </div>
  );
};
