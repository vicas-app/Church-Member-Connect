import React from 'react';

interface FloatingActionButtonProps {
    onClick: () => void;
    children: React.ReactNode;
    ariaLabel: string;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ onClick, children, ariaLabel }) => {
    return (
        <div className="fixed bottom-24 right-4 z-20">
            <button
                onClick={onClick}
                aria-label={ariaLabel}
                className="bg-brand-accent hover:bg-brand-accent-dark text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-105"
            >
                {children}
            </button>
        </div>
    );
};

export default FloatingActionButton;
