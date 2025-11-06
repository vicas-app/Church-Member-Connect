import React, { useState } from 'react';

interface ChurchIdModalProps {
    onConnect: (id: string) => void;
    status: 'idle' | 'connecting' | 'error';
}

const ChurchIdModal: React.FC<ChurchIdModalProps> = ({ onConnect, status }) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            onConnect(inputValue.trim());
        }
    };

    return (
        <div className="fixed inset-0 bg-brand-light flex items-center justify-center p-4 z-50">
            <div className="bg-brand-white w-full max-w-sm p-8 rounded-lg shadow-2xl border border-brand-border">
                <h1 className="text-2xl font-bold text-center text-brand-dark mb-4">Connect to Your Church</h1>
                <p className="text-center text-brand-secondary mb-6">
                    Please enter your church's unique ID to access the community app.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="church-id" className="sr-only">Church ID</label>
                        <input
                            id="church-id"
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Enter Church ID"
                            className="w-full bg-brand-light border border-brand-border rounded-lg py-3 px-4 text-brand-dark placeholder-brand-secondary text-center focus:outline-none focus:ring-2 focus:ring-brand-accent"
                            disabled={status === 'connecting'}
                            aria-describedby="error-message"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={status === 'connecting' || !inputValue.trim()}
                        className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {status === 'connecting' ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Connecting...
                            </>
                        ) : 'Connect'}
                    </button>
                    {status === 'error' && (
                         <p id="error-message" className="text-red-500 text-sm text-center pt-2">
                           Could not find a church with that ID. Please check and try again.
                         </p>
                    )}
                </form>
            </div>
        </div>
    );
};

export default ChurchIdModal;
