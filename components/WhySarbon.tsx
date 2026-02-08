
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageWithFallback from './ImageWithFallback';
import AnimatedBackground from './AnimatedBackground';

const WhySarbon: React.FC = () => {
    const { t } = useLanguage();
    const values = t('whyUs.values', { returnObjects: true }) as { title: string; description: string; icon: string }[];

    return (
        <section id="why-us" className="relative py-20 sm:py-28 bg-white dark:bg-black/20 overflow-hidden">
            <AnimatedBackground />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-light-text dark:text-white">{t('whyUs.title')}</h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">{t('whyUs.subtitle')}</p>
                </div>
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="hidden lg:block">
                        <ImageWithFallback 
                            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                            alt={t('whyUs.imageAlt')}
                            className="rounded-2xl shadow-2xl shadow-blue-500/10 transform transition-transform duration-500 hover:scale-105"
                        />
                    </div>
                    <div className="space-y-10">
                        {values.map((value, index) => (
                            <div key={index} className="flex items-start space-x-6">
                                <div className="flex-shrink-0 inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-brand-dark border-2 border-brand-blue/20 dark:border-brand-blue/50">
                                    <svg className="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={value.icon}></path></svg>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-light-text dark:text-white mb-2">{value.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{value.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhySarbon;
