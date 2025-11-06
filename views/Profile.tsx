import React from 'react';
import { User } from '../types';

const memberUser: User = {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'Member',
    avatarUrl: 'https://picsum.photos/seed/user2/200',
    joinDate: '2023-02-20',
};

const ProfileView: React.FC = () => {
    return (
        <div className="flex flex-col items-center pt-8">
            <div className="bg-brand-white p-8 rounded-lg shadow-lg border border-brand-border w-full max-w-sm text-center">
                <img 
                    src={memberUser.avatarUrl} 
                    alt={memberUser.name} 
                    className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-brand-accent"
                />
                <h2 className="text-2xl font-bold text-brand-dark">{memberUser.name}</h2>
                <p className="text-brand-accent">{memberUser.email}</p>
                <span className="mt-4 inline-block px-4 py-1 text-sm font-semibold rounded-full bg-gray-200 text-gray-800">
                    {memberUser.role}
                </span>

                <div className="mt-6 text-left space-y-3 text-brand-secondary">
                    <div className="flex justify-between">
                        <span className="font-semibold">Member Since:</span>
                        <span>{new Date(memberUser.joinDate).toLocaleDateString()}</span>
                    </div>
                </div>

                <button className="mt-8 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Log Out
                </button>
            </div>
        </div>
    );
};

export default ProfileView;