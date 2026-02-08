
import React from 'react';

const AnimatedBackground: React.FC = () => {
    return (
        <>
            <div className="absolute inset-0 bg-grid-slate-200 dark:bg-grid-slate-800 [mask-image:linear-gradient(to_bottom,white_0%,transparent_100%)]"></div>
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute -top-10 -left-10 w-48 h-48 bg-brand-blue/10 rounded-full animate-float3d opacity-50 dark:opacity-100 filter blur-md"></div>
                <div className="absolute top-1/4 right-10 w-32 h-32 bg-brand-orange/10 rounded-2xl animate-float3d [animation-delay:-4s] filter blur-md"></div>
                <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-brand-teal/10 rounded-full animate-float3d [animation-delay:-8s] opacity-50 dark:opacity-100 filter blur-md"></div>
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-blue/5 rounded-xl animate-float3d [animation-delay:-12s] transform rotate-45 filter blur-md"></div>
            </div>
        </>
    );
}

export default AnimatedBackground;
