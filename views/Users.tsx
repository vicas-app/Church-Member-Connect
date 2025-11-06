
import React, { useState } from 'react';
import { User } from '../types';
import Modal from '../components/Modal';

const mockUsers: User[] = [
    { id: '1', name: 'John Doe', email: 'john.doe@example.com', role: 'Admin', avatarUrl: 'https://picsum.photos/seed/user1/100', joinDate: '2023-01-15' },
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
            <p className="text-gray-500 text-xs mt-1">Joined: {new Date(user.joinDate).toLocaleDateString()}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
            user.role === 'Admin' ? 'bg-blue-100 text-blue-800' : 
            user.role === 'Worker' ? 'bg-yellow-100 text-yellow-800' : 
            'bg-gray-200 text-gray-800'
        }`}>
            {user.role}
        </span>
    </button>
);

const UserProfileModal: React.FC<{
    user: User | null;
    isOpen: boolean;
    onClose: () => void;
    onUpdateRole: (userId: string, newRole: User['role']) => void;
}> = ({ user, isOpen, onClose, onUpdateRole }) => {
    
    const [currentRole, setCurrentRole] = useState<User['role'] | undefined>(user?.role);

    React.useEffect(() => {
        if(user) {
            setCurrentRole(user.role);
        }
    }, [user]);

    if (!user) return null;

    const handleSave = () => {
        if (currentRole) {
            onUpdateRole(user.id, currentRole);
        }
    };
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="User Profile">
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
                
                <div className="w-full pt-4 border-t border-brand-border">
                    <label htmlFor="role-select" className="block text-sm font-medium text-brand-secondary mb-2">Change Role</label>
                    <select
                        id="role-select"
                        value={currentRole}
                        onChange={(e) => setCurrentRole(e.target.value as User['role'])}
                        className="w-full bg-brand-light border border-brand-border rounded-lg py-2 px-3 text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    >
                        <option value="Member">Member</option>
                        <option value="Worker">Worker</option>
                        <option value="Admin">Admin</option>
                    </select>
                </div>

                <button 
                    onClick={handleSave}
                    className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-2 px-4 rounded-lg transition-colors mt-4">
                    Save Changes
                </button>
            </div>
        </Modal>
    )
}

const UsersView: React.FC = () => {
    const [users, setUsers] = useState<User[]>(mockUsers);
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
    
    const handleUpdateRole = (userId: string, newRole: User['role']) => {
        setUsers(users.map(u => (u.id === userId ? { ...u, role: newRole } : u)));
        handleCloseModal();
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
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-brand-white border border-brand-border rounded-lg py-2 px-4 text-brand-dark placeholder-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-accent"
                />
            </div>
            {filteredUsers.length > 0 ? (
                filteredUsers.map(user => <UserCard key={user.id} user={user} onSelect={handleSelectUser} />)
            ) : (
                <p className="text-center text-brand-secondary mt-8">No users found.</p>
            )}

            <UserProfileModal 
                user={selectedUser}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onUpdateRole={handleUpdateRole}
            />
        </div>
    );
};

export default UsersView;