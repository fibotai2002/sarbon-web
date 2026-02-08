
import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';
import MenuIcon from './icons/MenuIcon';
import XIcon from './icons/XIcon';

const Header: React.FC = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#home', key: 'home' },
    { href: '#problem-solution', key: 'about' },
    { href: '#services', key: 'services' },
    { href: '#why-us', key: 'whyUs' },
    { href: '#testimonials', key: 'testimonials' },
    { href: '#contact', key: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Mobile menu ochilganda body scroll ni bloklash
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const NavLinks: React.FC<{ className?: string }> = ({ className }) => (
    <nav className={className}>
      {navLinks.map(link => (
        <a
          key={link.key}
          href={link.href}
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-blue dark:hover:text-brand-blue transition-colors duration-300"
        >
          {t(`header.${link.key}`)}
        </a>
      ))}
    </nav>
  )

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-light-bg/80 dark:bg-brand-dark/80 backdrop-blur-lg shadow-md' : 'py-6'}`}>
        <div className="container mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="hidden lg:flex items-center space-x-8">
            <NavLinks className="flex items-center space-x-8" />
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="#contact"
              className="hidden sm:inline-block bg-brand-blue text-white font-bold py-2 px-6 rounded-full hover:bg-blue-600 transition-colors duration-300 transform hover:scale-105"
            >
              {t('header.connect')}
            </a>
            <LanguageSwitcher />
            <ThemeToggle />
            <div className="lg:hidden">
              <button onClick={toggleMobileMenu} aria-label="Toggle menu">
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 bg-light-bg dark:bg-brand-dark transform transition-transform duration-300 ease-in-out lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-6">
          <button onClick={toggleMobileMenu} aria-label="Close menu">
            <XIcon className="w-8 h-8" />
          </button>
        </div>
        <NavLinks className="flex flex-col items-center justify-center h-full space-y-8 text-2xl" />
      </div>
    </>
  );
};

export default Header;