
import React from 'react';
import Logo from './Logo';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-white dark:bg-black/30 border-t border-slate-200 dark:border-slate-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
                    
                    <div className="flex flex-col items-center md:items-start">
                        <Logo />
                        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xs">
                            {t('footer.tagline')}
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="font-bold text-light-text dark:text-white text-lg mb-4">{t('footer.contactsTitle')}</h4>
                        <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                            <li className="flex items-center justify-center md:justify-start">
                                <svg className="w-5 h-5 mr-3 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                <a href="tel:+998912866699" className="hover:text-light-text dark:hover:text-white transition-colors">+998 (91) 286-66-99</a>
                            </li>
                            <li className="flex items-center justify-center md:justify-start">
                                <svg className="w-5 h-5 mr-3 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                <a href="mailto:sarbonorganization@gmail.com" className="hover:text-light-text dark:hover:text-white transition-colors">sarbonorganization@gmail.com</a>
                            </li>
                            <li className="flex items-center justify-center md:justify-start">
                               <svg className="w-5 h-5 mr-3 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <span>{t('footer.location')}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} {t('footer.copyright')}</p>
                    <div className="flex space-x-4 mt-4 sm:mt-0">
                         <a href="https://t.me/sarbon_agency" target="_blank" rel="noopener noreferrer" className="hover:text-light-text dark:hover:text-white transition-colors">Telegram</a>
                         <a href="https://www.instagram.com/sarbonagency?igsh=Z2oyd211d3ZwNG5y&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-light-text dark:hover:text-white transition-colors">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;