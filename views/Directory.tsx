import React, { useState } from 'react';
import { User } from '../types';
import Modal from '../components/Modal';

const mockUsers: User[] = [
    { id: '1', name: 'John Doe', email: 'john.doe@example.com', role: 'Member', avatarUrl: 'https://picsum.photos/seed/user1/100', joinDate: '2023-01-15' },
    { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Member', avatarUrl: 'https://picsum.photos/seed/user2/100', joinDate: '2023-02-20' },
    { id: '3', name: 'Peter Jones', email: 'peter.jones@example.com', role: 'Worker', avatarUrl: 'https://picsum.photos/seed/user3/100', joinDate: '2023-03-10' },
    { id: '4', name: 'Mary Williams', email: 'mary.w@example.com', role: 'Member', avatarUrl: 'https://picsum.photos/seed/user4/100', joinDate: '2023-05-01' },
    { id: '5', name: 'David Brown', email: 'd.brown@example.com', role: 'Member', avatarUrl: 'https://picsum.photos/seed/user5/100', joinDate: '2023-06-18' },
];

const UserCard: React.FC<{ user: User, onSelect: (user: User) => void }> = ({ user, onSelect }) => (
    <button onClick={() => onSelect(user)} className="w-full text-left bg-brand-white rounded-lg shadow-sm border border-brand-border p-4 flex items-center space-x-4 hover:bg-gray-50 transition-colors duration-200">
        <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
        <div className="flex-grow">
            <p className="font-bold text-brand-dark text-lg">{user.name}</p>
            <p className="text-brand-secondary text-sm">{user.email}</p>
        </div>
        {user.role !== 'Member' && (
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                user.role === 'Admin' ? 'bg-blue-100 text-blue-800' : 
                user.role === 'Worker' ? 'bg-yellow-100 text-yellow-800' : 
                ''
            }`}>
                {user.role}
            </span>
        )}
    </button>
);

const UserProfileModal: React.FC<{ user: User | null; isOpen: boolean; onClose: () => void; }> = ({ user, isOpen, onClose }) => {
    if (!user) return null;
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Member Profile">
            <div className="flex flex-col items-center text-center space-y-4">
                 <img 
                    src={user.avatarUrl} 
                    alt={user.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-brand-accent"
                />
                <div>
                    <h2 className="text-2xl font-bold text-brand-dark">{user.name}</h2>
                    <p className="text-brand-accent">{user.email}</p>
                    <p className="text-brand-secondary text-sm mt-1">Member Since: {new Date(user.joinDate).toLocaleDateString()}</p>
                </div>
            </div>
        </Modal>
    )
}

const DirectoryView: React.FC = () => {
    const [users] = useState<User[]>(mockUsers);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSelectUser = (user: User) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedUser(null);
    };
    
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-4">
             <div className="relative">
                <input
                    type="text"
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-brand-white border border-brand-border rounded-lg py-2 px-4 text-brand-dark placeholder-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-accent"
                />
            </div>
            {filteredUsers.length > 0 ? (
                filteredUsers.map(user => <UserCard key={user.id} user={user} onSelect={handleSelectUser} />)
            ) : (
                <p className="text-center text-brand-secondary mt-8">No members found.</p>
            )}

            <UserProfileModal 
                user={selectedUser}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </div>
    );
};

export default DirectoryView;