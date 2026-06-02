import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'bn' | 'en';

interface Translations {
  nav: {
    home: string;
    report: string;
    track: string;
    dashboard: string;
    map: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  features: {
    report: string;
    track: string;
    dashboard: string;
    map: string;
  };
  cta: {
    report: string;
    learn: string;
    track: string;
  };
  tagline: string;
  categories: {
    corruption: string;
    health: string;
    waste: string;
    roads: string;
    justice: string;
    other: string;
  };
  status: {
    pending: string;
    progress: string;
    resolved: string;
    rejected: string;
  };
}

const translations: Record<Language, Translations> = {
  bn: {
    nav: {
      home: 'হোম',
      report: 'অভিযোগ করুন',
      track: 'ট্র্যাক করুন',
      dashboard: 'ড্যাশবোর্ড',
      map: 'দুর্নীতির মানচিত্র',
    },
    hero: {
      title: 'নাগরিককণ্ঠ',
      subtitle: 'স্বচ্ছ বাংলাদেশ গড়ার অঙ্গীকার',
      description: 'নিরাপদে দুর্নীতি ও নাগরিক সমস্যার অভিযোগ করুন। অগ্রগতি ট্র্যাক করুন এবং স্বচ্ছতার ড্যাশবোর্ড দেখুন।',
    },
    features: {
      report: 'নিরাপদ অভিযোগ',
      track: 'অগ্রগতি দেখুন',
      dashboard: 'স্বচ্ছ তথ্য',
      map: 'দুর্নীতির মানচিত্র',
    },
    cta: {
      report: 'অভিযোগ করুন',
      learn: 'আরও জানুন',
      track: 'ট্র্যাক করুন',
    },
    tagline: 'নাগরিকদের কণ্ঠস্বর',
    categories: {
      corruption: 'দুর্নীতি',
      health: 'স্বাস্থ্য',
      waste: 'বর্জ্য ব্যবস্থাপনা',
      roads: 'সড়ক ও যোগাযোগ',
      justice: 'বিচার ব্যবস্থা',
      other: 'অন্যান্য',
    },
    status: {
      pending: 'অপেক্ষমান',
      progress: 'কার্যক্রম চলমান',
      resolved: 'সমাধান হয়েছে',
      rejected: 'প্রত্যাখ্যাত',
    },
  },
  en: {
    nav: {
      home: 'Home',
      report: 'Report Issue',
      track: 'Track Progress',
      dashboard: 'Dashboard',
      map: 'Corruption Map',
    },
    hero: {
      title: 'Nagorik Kontho',
      subtitle: 'Building a Transparent Bangladesh',
      description: 'Safely report corruption and civic issues. Track progress and access public transparency dashboards.',
    },
    features: {
      report: 'Safe Reporting',
      track: 'Track Progress',
      dashboard: 'Public Data',
      map: 'Corruption Map',
    },
    cta: {
      report: 'Report Issue',
      learn: 'Learn More',
      track: 'Track Progress',
    },
    tagline: 'The Voice of Citizens',
    categories: {
      corruption: 'Corruption',
      health: 'Health Services',
      waste: 'Waste Management',
      roads: 'Roads & Transport',
      justice: 'Justice System',
      other: 'Other Issues',
    },
    status: {
      pending: 'Pending',
      progress: 'In Progress',
      resolved: 'Resolved',
      rejected: 'Rejected',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('bn');
  
  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};