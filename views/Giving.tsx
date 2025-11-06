import React, { useState } from 'react';
import { Donation } from '../types';
import Modal from '../components/Modal';

// Mocked ID of the current logged-in user
const CURRENT_USER_ID = '2'; 

const mockDonations: (Donation & { userName: string })[] = [
    { id: '1', userId: '1', userName: 'John Doe', amount: 100, type: 'Tithing', date: '2024-07-28' },
    { id: '2', userId: '2', userName: 'Jane Smith', amount: 50, type: 'Offering', date: '2024-07-28' },
    { id: '3', userId: '3', userName: 'Peter Jones', amount: 200, type: 'Tithing', date: '2024-07-21' },
    { id: '4', userId: '4', userName: 'Mary Williams', amount: 20, type: 'Offering', date: '2024-07-21' },
    { id: '5', userId: '2', userName: 'Jane Smith', amount: 150, type: 'Tithing', date: '2024-07-14' },
    { id: '6', userId: '1', userName: 'John Doe', amount: 75, type: 'Offering', date: '2024-07-14' },
];


const DonationRow: React.FC<{ donation: Donation & { userName: string } }> = ({ donation }) => (
    <div className="bg-brand-white border border-brand-border p-3 rounded-lg flex justify-between items-center">
        <div>
            <p className="font-semibold text-brand-dark">{donation.type}</p>
            <p className="text-xs text-brand-secondary">{new Date(donation.date).toLocaleDateString()}</p>
        </div>
        <p className="font-bold text-lg text-green-500">${donation.amount.toFixed(2)}</p>
    </div>
);

const GiveModal: React.FC<{ isOpen: boolean; onClose: () => void; onDonate: (amount: number, type: Donation['type']) => void; }> = ({ isOpen, onClose, onDonate }) => {
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<Donation['type']>('Offering');

    const handleDonate = () => {
        const numAmount = parseFloat(amount);
        if (numAmount > 0) {
            onDonate(numAmount, type);
            setAmount('');
        } else {
            alert('Please enter a valid amount.');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Make a Donation">
            <div className="space-y-4">
                <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-brand-secondary mb-1">Amount ($)</label>
                    <input
                        id="amount"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-brand-light border border-brand-border rounded-lg py-2 px-3 text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    />
                </div>
                 <div>
                    <label htmlFor="type" className="block text-sm font-medium text-brand-secondary mb-1">Type</label>
                    <select
                        id="type"
                        value={type}
                        onChange={(e) => setType(e.target.value as Donation['type'])}
                        className="w-full bg-brand-light border border-brand-border rounded-lg py-2 px-3 text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    >
                        <option>Offering</option>
                        <option>Tithing</option>
                    </select>
                </div>
                <button
                    onClick={handleDonate}
                    className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                    Submit Donation
                </button>
            </div>
        </Modal>
    );
};


const GivingView: React.FC = () => {
    const [donations, setDonations] = useState(mockDonations);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const userDonations = donations
        .filter(d => d.userId === CURRENT_USER_ID)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        
    const handleDonate = (amount: number, type: Donation['type']) => {
        const newDonation = {
            id: `don-${Date.now()}`,
            userId: CURRENT_USER_ID,
            userName: 'Jane Smith', // In a real app, this would come from user context
            amount,
            type,
            date: new Date().toISOString().split('T')[0],
        };
        setDonations(prev => [newDonation, ...prev]);
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
             <button
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-3 px-4 rounded-lg transition-colors"
            >
                Give Now
            </button>
            
            <div>
                <h2 className="text-xl font-bold text-brand-dark mb-2">My Giving History</h2>
                 <div className="space-y-3">
                    {userDonations.length > 0 ? (
                        userDonations.map(donation => (
                            <DonationRow key={donation.id} donation={donation} />
                        ))
                    ) : (
                        <p className="text-center text-brand-secondary mt-4">You have no recorded donations.</p>
                    )}
                 </div>
            </div>

            <GiveModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onDonate={handleDonate}
            />
        </div>
    );
};

export default GivingView;