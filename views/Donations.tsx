
import React from 'react';
import { Donation } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// FIX: Correctly type mockDonations to include userName and add the missing userId property to align with the Donation type.
const mockDonations: (Donation & { userName: string })[] = [
    { id: '1', userId: '1', userName: 'John Doe', amount: 100, type: 'Tithing', date: '2024-07-28' },
    { id: '2', userId: '2', userName: 'Jane Smith', amount: 50, type: 'Offering', date: '2024-07-28' },
    { id: '3', userId: '3', userName: 'Peter Jones', amount: 200, type: 'Tithing', date: '2024-07-21' },
    { id: '4', userId: '4', userName: 'Mary Williams', amount: 20, type: 'Offering', date: '2024-07-21' },
    { id: '5', userId: '5', userName: 'David Brown', amount: 150, type: 'Tithing', date: '2024-07-14' },
    { id: '6', userId: '1', userName: 'John Doe', amount: 75, type: 'Offering', date: '2024-07-14' },
];

const chartData = [
    { name: 'Week 1', Tithing: 400, Offering: 240 },
    { name: 'Week 2', Tithing: 300, Offering: 139 },
    { name: 'Week 3', Tithing: 200, Offering: 980 },
    { name: 'Week 4', Tithing: 278, Offering: 390 },
];


// FIX: Update prop type to match the extended donation object with userName.
const DonationRow: React.FC<{ donation: Donation & { userName: string } }> = ({ donation }) => (
    <div className="bg-brand-white border border-brand-border p-3 rounded-lg flex justify-between items-center">
        <div>
            <p className="font-semibold text-brand-dark">{donation.userName}</p>
            <p className="text-xs text-brand-secondary">{new Date(donation.date).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
             <p className="font-bold text-lg text-green-500">${donation.amount.toFixed(2)}</p>
             <span className={`px-2 py-0.5 text-xs rounded-full ${donation.type === 'Tithing' ? 'bg-indigo-100 text-indigo-800' : 'bg-sky-100 text-sky-800'}`}>
                {donation.type}
            </span>
        </div>
    </div>
);


const DonationsView: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-brand-dark mb-2">Monthly Giving Summary</h2>
                <div className="bg-brand-white border border-brand-border p-4 rounded-lg h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#4a5568" fontSize={12} />
                            <YAxis stroke="#4a5568" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#ffffff',
                                    border: '1px solid #e2e8f0',
                                    color: '#2d3748'
                                }}
                                cursor={{ fill: '#f7fafc' }}
                            />
                            <Bar dataKey="Tithing" fill="#818cf8" />
                            <Bar dataKey="Offering" fill="#38b2ac" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-brand-dark mb-2">Recent Donations</h2>
                 <div className="space-y-3">
                    {mockDonations.map(donation => (
                        <DonationRow key={donation.id} donation={donation} />
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default DonationsView;