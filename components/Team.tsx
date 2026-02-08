
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageWithFallback from './ImageWithFallback';
import AnimatedBackground from './AnimatedBackground';
import TelegramIcon from './icons/TelegramIcon';
import InstagramIcon from './icons/InstagramIcon';

const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
    switch (name) {
        case 'telegram':
            return <TelegramIcon className="w-6 h-6" />;
        case 'instagram':
            return <InstagramIcon className="w-6 h-6" />;
        default:
            return null;
    }
};

const Team: React.FC = () => {
    const { t } = useLanguage();
    const teamMembers = t('team.members', { returnObjects: true }) as {
        name: string;
        role: string;
        avatar: string;
        socials: { name: string; url: string }[];
    }[];

    return (
        <section id="team" className="relative py-20 sm:py-28 bg-white dark:bg-black/20 overflow-hidden">
            <AnimatedBackground />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-light-text dark:text-white">{t('team.title')}</h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">{t('team.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-8 text-center transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-blue/10 border border-slate-200 dark:border-slate-700">
                            <ImageWithFallback
                                src={member.avatar}
                                alt={member.name}
                                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover ring-4 ring-brand-blue/20"
                            />
                            <h3 className="text-2xl font-bold text-light-text dark:text-white mb-1">{member.name}</h3>
                            <p className="text-brand-blue font-semibold mb-6">{member.role}</p>
                            <div className="flex justify-center space-x-4">
                                {member.socials.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        className="text-slate-500 dark:text-slate-400 hover:text-brand-blue dark:hover:text-brand-blue transition-colors"
                                    >
                                        <SocialIcon name={social.name} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
