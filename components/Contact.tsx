import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import AnimatedBackground from './AnimatedBackground';

// Bot token va chat ID lar .env.local faylidan olinadi
const BOT_TOKEN = import.meta.env.VITE_BOT_TOKEN;
const CHAT_IDS = import.meta.env.VITE_CHAT_IDS?.split(',') || [];

const Contact: React.FC = () => {
    const { t, lang } = useLanguage();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    // Validatsiya funksiyalari
    const validateName = (name: string): boolean => {
        return name.trim().length >= 2 && /^[a-zA-Zа-яА-ЯўғҳқўҚҒҲЎёЁ\s'-]+$/.test(name);
    };

    const validatePhone = (phone: string): boolean => {
        const phoneRegex = /^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;
        return phoneRegex.test(phone);
    };

    // Muvaffaqiyat xabari 5 soniyadan keyin avtomatik yo'qoladi
    useEffect(() => {
        if (status === 'success') {
            const timer = setTimeout(() => {
                setStatus('idle');
                setMessage('');
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [status]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!BOT_TOKEN) {
            setStatus('error');
            setMessage(t('contact.error.noToken'));
            return;
        }

        if (!name || !phone) {
            setStatus('error');
            setMessage(t('contact.error.noInfo'));
            return;
        }

        // Ism validatsiyasi
        if (!validateName(name)) {
            setStatus('error');
            setMessage(lang === 'uz'
                ? 'Ism kamida 2 harfdan iborat bo\'lishi kerak va faqat harflardan tashkil topishi lozim.'
                : lang === 'ru'
                    ? 'Имя должно содержать минимум 2 буквы и состоять только из букв.'
                    : 'Name must be at least 2 characters long and contain only letters.');
            return;
        }

        // Telefon validatsiyasi
        if (!validatePhone(phone)) {
            setStatus('error');
            setMessage(lang === 'uz'
                ? 'Telefon raqam formati noto\'g\'ri. Misol: +998 91 234 56 78'
                : lang === 'ru'
                    ? 'Неверный формат номера телефона. Пример: +998 91 234 56 78'
                    : 'Invalid phone format. Example: +998 91 234 56 78');
            return;
        }

        setStatus('loading');
        setMessage('');

        const currentDate = new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' });
        const text = `🔔 Yangi xabar:\n\n👤 Ism: ${name}\n📞 Telefon: ${phone}\n🗓️ Sana: ${currentDate}`;

        const promises = CHAT_IDS.map(chatId =>
            fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text,
                }),
            }).then(response => {
                if (!response.ok) {
                    return response.json().then(err => Promise.reject(err));
                }
                return response.json();
            })
        );

        try {
            await Promise.all(promises);
            setStatus('success');
            setMessage(t('contact.successMessage'));
            setName('');
            setPhone('');
        } catch (error) {
            if (import.meta.env.DEV) {
                console.error('Telegram API Error:', error);
            }
            setStatus('error');
            setMessage(t('contact.error.generic'));
        }
    };

    return (
        <section id="contact" className="relative py-20 sm:py-28 bg-white dark:bg-black/20 overflow-hidden">
            <AnimatedBackground />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-light-text dark:text-white">{t('contact.title')}</h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
                        {t('contact.subtitle')}
                    </p>
                </div>

                <div className="mt-12 max-w-xl mx-auto">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="sr-only">{t('contact.namePlaceholder')}</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="block w-full bg-slate-100 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 rounded-lg py-3 px-4 text-light-text dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition"
                                placeholder={t('contact.namePlaceholder')}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="phone" className="sr-only">{t('contact.phonePlaceholder')}</label>
                            <input
                                type="tel"
                                name="phone"
                                id="phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="block w-full bg-slate-100 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 rounded-lg py-3 px-4 text-light-text dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition"
                                placeholder={t('contact.phonePlaceholder')}
                                required
                            />
                        </div>
                        <div>
                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                aria-busy={status === 'loading'}
                                className="w-full bg-brand-blue text-white text-lg font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-colors duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/30 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {status === 'loading' ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        {t('contact.sending')}
                                    </span>
                                ) : t('contact.submitButton')}
                            </button>
                        </div>
                    </form>
                    {message && (
                        <div
                            role="alert"
                            aria-live="polite"
                            className={`mt-4 text-center p-3 rounded-lg ${status === 'success' ? 'bg-green-500/20 text-green-400 dark:text-green-300' : 'bg-red-500/20 text-red-500 dark:text-red-300'}`}
                        >
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
