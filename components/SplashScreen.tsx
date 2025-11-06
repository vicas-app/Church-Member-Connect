import React from 'react';

interface SplashScreenProps {
    churchInfo: { name: string; logoUrl: string } | null;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ churchInfo }) => {
    return (
        <div className="fixed inset-0 bg-brand-light flex flex-col items-center justify-center z-50">
            <div className="flex flex-col items-center">
                <div className="w-24 h-24">
                    {churchInfo?.logoUrl && (
                        <img src={churchInfo.logoUrl} alt={`${churchInfo.name || 'Church'} Logo`} className="w-24 h-24 rounded-full object-cover shadow-md" />
                    )}
                </div>
                
                <h1 className="text-2xl font-bold text-brand-dark mt-4">{churchInfo?.name || 'Church Member Connect'}</h1>
                <p className="text-brand-secondary mt-2">Preparing your experience...</p>
            </div>
             <div className="absolute bottom-16">
                <svg className="animate-spin h-8 w-8 text-brand-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </div>
        </div>
    );
};

export default SplashScreen;