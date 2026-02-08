
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import AnimatedBackground from './AnimatedBackground';

const Services: React.FC = () => {
    const { t } = useLanguage();
    const servicesData = t('services.list', { returnObjects: true }) as { title: string; description: string; icon: string, color: string }[];

    return (
        <section id="services" className="relative py-20 sm:py-28 bg-light-bg dark:bg-brand-dark overflow-hidden">
            <AnimatedBackground />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-light-text dark:text-white">{t('services.title')}</h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">{t('services.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map((service, index) => (
                        <div key={index} className="bg-white dark:bg-slate-800/40 rounded-2xl p-8 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-blue/10 border border-slate-200 dark:border-transparent dark:hover:border-brand-blue/30">
                            <div className={`${service.color} text-white rounded-xl w-16 h-16 flex items-center justify-center mb-6`}>
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d={service.icon} /></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-light-text dark:text-white mb-4">{service.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-6">{service.description}</p>
                            <a href="#contact" className="font-semibold text-brand-blue hover:text-blue-500 dark:hover:text-blue-300 transition-colors">
                                {t('services.learnMore')} &rarr;
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
