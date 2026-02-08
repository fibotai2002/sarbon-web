
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import i18next from 'i18next';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { translations } from '../lib/translations';

type Language = 'uz' | 'ru' | 'en';

interface LanguageContextType {
  lang: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, options?: any) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Initialize i18next once.
i18next.init({
  interpolation: { escapeValue: false },
  lng: 'uz', // default language
  resources: translations,
  fallbackLng: 'uz', // Use uzbek if a key is missing in the current language
});

// Helper component that lives inside I18nextProvider and has access to its context.
// It manages the language state and provides our custom LanguageContext.
const LanguageManager: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { t, i18n } = useTranslation();
    
    // Initialize state from localStorage or default to 'uz'
    const [lang, setLang] = useState<Language>(() => {
        if (typeof window !== 'undefined') {
            const savedLang = localStorage.getItem('language');
            if (savedLang === 'uz' || savedLang === 'ru' || savedLang === 'en') {
                return savedLang;
            }
        }
        return 'uz';
    });

    // Effect to update i18next, localStorage, and html lang attribute when state changes.
    useEffect(() => {
        i18n.changeLanguage(lang);
        localStorage.setItem('language', lang);
        document.documentElement.lang = lang;
    }, [lang, i18n]);

    // Function to update the language state
    const setLanguage = (newLang: Language) => {
        setLang(newLang);
    };
    
    // Provide our custom context to children
    return (
        <LanguageContext.Provider value={{ lang, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};


// This is the main provider to be used in App.tsx
// It sets up the i18next context.
export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <I18nextProvider i18n={i18next}>
        <LanguageManager>
            {children}
        </LanguageManager>
    </I18nextProvider>
  );
};

// The custom hook to consume our context.
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
