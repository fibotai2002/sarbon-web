
import React, { useState, useEffect } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ src, alt, className }) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    setStatus('loading');
    const img = new Image();
    img.src = src;
    img.onload = () => setStatus('loaded');
    img.onerror = () => setStatus('error');
  }, [src]);

  if (status === 'loading') {
    return (
      <div className={`bg-slate-200 dark:bg-slate-700 animate-pulse ${className}`}></div>
    );
  }

  if (status === 'error') {
    return (
      <div className={`bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 ${className}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1-1m6-5a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
    );
  }

  return <img src={src} alt={alt} className={`${className} transition-opacity duration-500 opacity-100`} />;
};

export default ImageWithFallback;
