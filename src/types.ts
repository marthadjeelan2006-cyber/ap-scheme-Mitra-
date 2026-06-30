export type Language = 'en' | 'te';

export type Category = 'farmers' | 'women' | 'students' | 'citizens' | 'youth' | 'all';

export interface Scheme {
  id: string;
  categories: Category[];
  names: {
    en: string;
    te: string;
  };
  benefitsBrief: {
    en: string;
    te: string;
  };
  benefitsDetail: {
    en: string;
    te: string;
  };
  description: {
    en: string;
    te: string;
  };
  eligibilityCriteria: {
    en: string[];
    te: string[];
  };
  // Numeric and category rules for automatic filtering
  calculatorRules: {
    minAge?: number;
    maxAge?: number;
    gendersAllowed: ('male' | 'female' | 'other')[];
    occupationsAllowed: ('farmer' | 'student' | 'unemployed' | 'salaried' | 'self_employed' | 'any')[];
    requiresRiceCard?: boolean;
    requiresLandOwnership?: boolean;
  };
  applySteps: {
    en: string[];
    te: string[];
  };
  documentsRequired: {
    en: string[];
    te: string[];
  };
  officialPortal?: string;
}

export interface UserEligibilityProfile {
  age: number;
  gender: 'male' | 'female' | 'other';
  occupation: 'farmer' | 'student' | 'unemployed' | 'salaried' | 'self_employed' | 'any';
  hasRiceCard: boolean;
  ownsLand: boolean;
}
