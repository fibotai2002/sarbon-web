
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import SarbonAssistantIcon from './icons/SarbonAssistantIcon';

const PHRASE_CHANGE_INTERVAL = 4000; // 4 seconds

const HeroInteractive: React.FC = () => {
    const { t } = useLanguage();
    const phrases = t('hero.interactivePhrases', { returnObjects: true }) as string[];

    // Start with the phrase from the screenshot
    const [phraseIndex, setPhraseIndex] = useState(2);

    useEffect(() => {
        if (!phrases || phrases.length === 0) return;

        const interval = setInterval(() => {
            setPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length);
        }, PHRASE_CHANGE_INTERVAL);

        return () => clearInterval(interval);
    }, [phrases.length]);

    return (
        <div className="flex items-center justify-center h-full w-full p-4 md:p-0">
            <div className="w-full max-w-lg bg-slate-200/20 dark:bg-brand-dark/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl shadow-blue-500/10">
                <div className="flex items-start justify-between space-x-4">
                    <p className="text-lg text-light-text dark:text-slate-200 pr-4 transition-opacity duration-500 ease-in-out">
                        {phrases[phraseIndex]}
                    </p>
                    <div className="flex-shrink-0 w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white animate-pulse-glow shadow-lg shadow-blue-500/30">
                        <SarbonAssistantIcon className="w-6 h-6" />
                    </div>
                </div>
                <div className="mt-6 space-y-3">
                    <div className="w-3/4 h-3 bg-slate-200/80 dark:bg-slate-700/50 rounded-full animate-pulse [animation-delay:-0.2s]"></div>
                    <div className="w-full h-3 bg-slate-200/80 dark:bg-slate-700/50 rounded-full animate-pulse"></div>
                </div>
            </div>
        </div>
    );
};

export default HeroInteractive;