
import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const languages = {
    uz: { name: 'O‘zbek', flag: '🇺🇿' },
    ru: { name: 'Русский', flag: '🇷🇺' },
    en: { name: 'English', flag: '🇬🇧' },
};

const LanguageSwitcher: React.FC = () => {
  const { lang, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (newLang: 'uz' | 'ru' | 'en') => {
    setLanguage(newLang);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors duration-300"
        aria-label="Change language"
      >
        <span className="text-xl">{languages[lang].flag}</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <ul>
            {Object.entries(languages).map(([key, value]) => (
              <li key={key}>
                <button
                  onClick={() => handleLanguageChange(key as 'uz' | 'ru' | 'en')}
                  className={`w-full text-left px-4 py-2 flex items-center space-x-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${lang === key ? 'font-bold text-brand-blue' : 'text-light-text dark:text-dark-text'}`}
                >
                  <span className="text-xl">{value.flag}</span>
                  <span>{value.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
