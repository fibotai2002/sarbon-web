
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageWithFallback from './ImageWithFallback';
import AnimatedBackground from './AnimatedBackground';

const Testimonials: React.FC = () => {
    const { t } = useLanguage();
    const testimonialsData = t('testimonials.list', { returnObjects: true }) as { quote: string; author: string; company: string; avatar: string }[];

    return (
        <section id="testimonials" className="relative py-20 sm:py-28 bg-light-bg dark:bg-brand-dark overflow-hidden">
            <AnimatedBackground />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-light-text dark:text-white">{t('testimonials.title')}</h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">{t('testimonials.subtitle')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonialsData.map((testimonial, index) => (
                        <div key={index} className="bg-white dark:bg-slate-800/40 p-8 rounded-2xl relative border border-slate-200 dark:border-slate-700 flex flex-col">
                            <svg className="absolute top-6 left-8 w-12 h-12 text-slate-200 dark:text-slate-700" fill="currentColor" viewBox="0 0 32 32">
                                <path d="M9.33,12.42h4.14L12,16.26V20H4V12.42h5.33ZM20,12.42h4.14L22.67,16.26V20H14.67V12.42H20Z"></path>
                            </svg>
                            <blockquote className="relative z-10 text-lg text-slate-600 dark:text-slate-300 italic leading-relaxed flex-grow">
                                "{testimonial.quote}"
                            </blockquote>
                            <footer className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 flex items-center">
                                <ImageWithFallback 
                                    src={testimonial.avatar} 
                                    alt={testimonial.author} 
                                    className="w-14 h-14 rounded-full object-cover mr-4"
                                />
                                <div>
                                    <div className="font-bold text-light-text dark:text-white">{testimonial.author}</div>
                                    <div className="text-sm text-brand-blue font-semibold">{testimonial.company}</div>
                                </div>
                            </footer>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
