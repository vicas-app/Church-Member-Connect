import React, { useState } from 'react';
import { PrayerRequest } from '../types';
import Modal from '../components/Modal';
import { PlusIcon } from '../components/Icon';

const mockPrayers: PrayerRequest[] = [
    { id: '1', userName: 'John Doe', request: 'Please pray for my mother\'s upcoming surgery. That the doctors have wisdom and that she has a peaceful recovery.', date: '2024-07-21', isAnonymous: false, isPrayedFor: false },
    { id: '2', userName: 'Anonymous', request: 'For guidance and clarity in a difficult career decision I have to make this week.', date: '2024-07-20', isAnonymous: true, isPrayedFor: true },
    { id: '3', userName: 'Mary Williams', request: 'Pray for traveling mercies for my family as we go on a long road trip.', date: '2024-07-19', isAnonymous: false, isPrayedFor: false },
    { id: '4', userName: 'David Brown', request: 'For strength and comfort for the Johnson family as they mourn their loss.', date: '2024-07-18', isAnonymous: false, isPrayedFor: true },
];


const PrayerCard: React.FC<{ prayer: PrayerRequest; onTogglePrayedFor: (id: string) => void; }> = ({ prayer, onTogglePrayedFor }) => (
    <div className={`bg-brand-white rounded-lg shadow-sm p-4 border-l-4 ${prayer.isPrayedFor ? 'border-brand-accent' : 'border-brand-border'}`}>
        <p className="text-brand-secondary">{prayer.request}</p>
        <div className="flex justify-between items-center mt-3">
            <p className="text-gray-500 text-xs">
                From: {prayer.isAnonymous ? 'Anonymous' : prayer.userName} &bull; {new Date(prayer.date).toLocaleDateString()}
            </p>
            <button
                onClick={() => onTogglePrayedFor(prayer.id)}
                className={`text-sm font-semibold py-1 px-3 rounded-full transition-colors ${
                    prayer.isPrayedFor
                        ? 'bg-brand-accent text-white'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
            >
                {prayer.isPrayedFor ? 'Prayed' : 'I Prayed'}
            </button>
        </div>
    </div>
);

const AddPrayerModal: React.FC<{isOpen: boolean, onClose: () => void, onSubmit: (request: string, isAnonymous: boolean) => void}> = ({isOpen, onClose, onSubmit}) => {
    const [request, setRequest] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(false);

    const handleSubmit = () => {
        if(request.trim()){
            onSubmit(request, isAnonymous);
            setRequest('');
            setIsAnonymous(false);
        } else {
            alert('Please enter a prayer request.');
        }
    };
    
    return(
        <Modal isOpen={isOpen} onClose={onClose} title="Submit a Prayer Request">
            <div className="space-y-4">
                <div>
                    <label htmlFor="prayer-request" className="block text-sm font-medium text-brand-secondary mb-1">Your Request</label>
                    <textarea 
                        id="prayer-request"
                        rows={5}
                        value={request}
                        onChange={e => setRequest(e.target.value)}
                        className="w-full bg-brand-light border border-brand-border rounded-lg py-2 px-3 text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        placeholder="Share what's on your heart..."
                    />
                </div>
                <div className="flex items-center">
                    <input 
                        id="anonymous-check"
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={e => setIsAnonymous(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-brand-accent bg-gray-100 focus:ring-brand-accent"
                    />
                    <label htmlFor="anonymous-check" className="ml-2 block text-sm text-brand-secondary">Post Anonymously</label>
                </div>
                 <button onClick={handleSubmit} className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Submit Request
                </button>
            </div>
        </Modal>
    )
}

const PrayersView: React.FC = () => {
    const [prayers, setPrayers] = useState<PrayerRequest[]>(mockPrayers);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const togglePrayedFor = (id: string) => {
        setPrayers(prayers.map(p => p.id === id ? { ...p, isPrayedFor: !p.isPrayedFor } : p));
    };

    const handleSubmitPrayer = (request: string, isAnonymous: boolean) => {
        const newPrayer: PrayerRequest = {
            id: `prayer-${Date.now()}`,
            userName: 'Current User', // In a real app
            request,
            isAnonymous,
            date: new Date().toISOString().split('T')[0],
            isPrayedFor: false
        };
        setPrayers(prev => [newPrayer, ...prev]);
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-4">
            <button
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
            >
                <PlusIcon />
                <span>Submit Prayer Request</span>
            </button>
            {prayers.sort((a,b) => (a.isPrayedFor ? 1 : -1) - (b.isPrayedFor ? 1 : -1) || new Date(b.date).getTime() - new Date(a.date).getTime()).map(prayer => (
                <PrayerCard key={prayer.id} prayer={prayer} onTogglePrayedFor={togglePrayedFor} />
            ))}
            <AddPrayerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSubmitPrayer} />
        </div>
    );
};

export default PrayersView;