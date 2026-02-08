
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import AnimatedBackground from './AnimatedBackground';
import HeroInteractive from './HeroInteractive';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <AnimatedBackground />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-light-text dark:text-white">
                    <span className="block">{t('hero.title1')}</span>
                    <span className="block text-brand-blue">{t('hero.title2')}</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg md:text-xl text-slate-600 dark:text-slate-300">
                    {t('hero.subtitle')}
                </p>
                <div className="mt-10">
                    <a href="#contact" className="bg-brand-blue text-white text-lg font-bold py-4 px-10 rounded-full hover:bg-blue-600 transition-colors duration-300 transform hover:scale-105 inline-block shadow-lg shadow-blue-500/30">
                        {t('hero.cta')}
                    </a>
                </div>
            </div>
            <div className="hidden md:block">
                <HeroInteractive />
            </div>
        </div>
    </section>
  );
};

export default Hero;