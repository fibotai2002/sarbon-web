
import React from 'react';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';
import { useLanguage } from '../contexts/LanguageContext';
import ImageWithFallback from './ImageWithFallback';
import AnimatedBackground from './AnimatedBackground';

const ProblemSolution: React.FC = () => {
    const { t } = useLanguage();

    const problems = t('problemSolution.problems', { returnObjects: true }) as string[];
    const solutions = t('problemSolution.solutions', { returnObjects: true }) as string[];

    return (
        <section id="problem-solution" className="relative py-20 sm:py-28 bg-white dark:bg-black/20 overflow-hidden">
            <AnimatedBackground />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-light-text dark:text-white">{t('problemSolution.title')}</h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">{t('problemSolution.subtitle')}</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="bg-slate-100 dark:bg-brand-dark/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
                            <h3 className="text-2xl font-bold text-light-text dark:text-slate-200 mb-6">{t('problemSolution.problemsTitle')}</h3>
                            <ul className="space-y-4">
                                {problems.map((problem, index) => (
                                    <li key={index} className="flex items-start">
                                        <XCircleIcon className="w-6 h-6 text-red-500 dark:text-brand-orange mr-3 flex-shrink-0 mt-1" />
                                        <span className="text-slate-600 dark:text-slate-300">{problem}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-slate-100 dark:bg-brand-dark/50 p-8 rounded-2xl border border-blue-200 dark:border-brand-blue/30 shadow-lg">
                            <h3 className="text-2xl font-bold text-light-text dark:text-slate-200 mb-6">{t('problemSolution.solutionsTitle')}</h3>
                            <ul className="space-y-4">
                                {solutions.map((solution, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircleIcon className="w-6 h-6 text-brand-blue mr-3 flex-shrink-0 mt-1" />
                                        <span className="text-slate-600 dark:text-slate-300">{solution}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="hidden lg:block">
                        <ImageWithFallback
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                            alt={t('problemSolution.imageAlt')}
                            className="rounded-2xl shadow-2xl shadow-blue-500/10 transform transition-transform duration-500 hover:scale-105"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSolution;
