
import React from 'react';

const Logo: React.FC = () => (
  <div className="flex items-center space-x-4">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="10" width="6" height="22" rx="2" fill="#0084FF"/>
        <rect x="9.5" y="4" width="6" height="28" rx="2" fill="#0084FF"/>
        <rect x="18.5" y="14" width="6" height="18" rx="2" fill="#0084FF"/>
    </svg>
    <span className="w-px h-8 bg-slate-300 dark:bg-white/50"></span>
    <span className="text-2xl font-semibold text-light-text dark:text-white tracking-wider">SARBON</span>
  </div>
);

export default Logo;
