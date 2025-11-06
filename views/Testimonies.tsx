import React, { useState } from 'react';
import { Testimony } from '../types';
import Modal from '../components/Modal';
import { PlusIcon } from '../components/Icon';

const mockTestimonies: Testimony[] = [
    { id: '1', userName: 'Jane Smith', title: 'Healed from Sickness', content: 'I was sick for weeks, but after the church prayed for me, I felt a miraculous recovery. Praise God!', date: '2024-07-20', status: 'Approved' },
    { id: '2', userName: 'Peter Jones', title: 'Found a New Job', content: 'After months of searching, I was blessed with a wonderful new job. I know it was through prayer and faith.', date: '2024-07-18', status: 'Approved' },
    { id: '3', userName: 'Anonymous', title: 'Family Restored', content: 'My family was going through a tough time, but through God\'s grace, we have found peace and reconciliation.', date: '2024-07-15', status: 'Pending' },
    { id: '4', userName: 'Mary Williams', title: 'A small miracle', content: 'Just wanted to share how God provided for a specific need this week in a way only He could. So thankful!', date: '2024-07-12', status: 'Rejected' },
    { id: '5', userName: 'David Brown', title: 'Strength in a Hard Time', content: 'The support from this community has been a beacon of light for me and my family. Thank you all for your prayers.', date: '2024-07-10', status: 'Approved' },
];

const TestimonyCard: React.FC<{ testimony: Testimony; }> = ({ testimony }) => {
    const [expanded, setExpanded] = useState(false);
    return (
        <div className="bg-brand-white rounded-lg shadow-sm border border-brand-border p-4">
            <h3 className="font-bold text-brand-dark text-lg">{testimony.title}</h3>
            <p className="text-brand-secondary text-sm">By: {testimony.userName} on {new Date(testimony.date).toLocaleDateString()}</p>
            <p onClick={() => setExpanded(!expanded)} className={`text-brand-secondary mt-2 ${!expanded ? 'line-clamp-3' : ''} cursor-pointer`}>
                {testimony.content}
            </p>
        </div>
    );
};

const ShareTestimonyModal: React.FC<{isOpen: boolean, onClose: () => void, onShare: (title: string, content: string) => void}> = ({isOpen, onClose, onShare}) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = () => {
        if (title.trim() && content.trim()) {
            onShare(title, content);
            setTitle('');
            setContent('');
        } else {
            alert('Please fill out both title and content.');
        }
    };
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Share Your Testimony">
            <div className="space-y-4">
                 <div>
                    <label htmlFor="testimony-title" className="block text-sm font-medium text-brand-secondary mb-1">Title</label>
                    <input
                        id="testimony-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., A Financial Blessing"
                        className="w-full bg-brand-light border border-brand-border rounded-lg py-2 px-3 text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    />
                </div>
                 <div>
                    <label htmlFor="testimony-content" className="block text-sm font-medium text-brand-secondary mb-1">Your Story</label>
                    <textarea
                        id="testimony-content"
                        rows={6}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Share what God has done..."
                        className="w-full bg-brand-light border border-brand-border rounded-lg py-2 px-3 text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    />
                </div>
                <button onClick={handleSubmit} className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Submit for Review
                </button>
            </div>
        </Modal>
    )
}

const TestimoniesView: React.FC = () => {
    const [testimonies, setTestimonies] = useState<Testimony[]>(mockTestimonies);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleShare = (title: string, content: string) => {
        const newTestimony: Testimony = {
            id: `test-${Date.now()}`,
            userName: 'Current User', // This would be dynamic in a real app
            title,
            content,
            date: new Date().toISOString().split('T')[0],
            status: 'Pending',
        };
        setTestimonies(prev => [newTestimony, ...prev]);
        setIsModalOpen(false);
    };

    const approvedTestimonies = testimonies.filter(t => t.status === 'Approved');

    return (
        <div className="space-y-4">
             <button
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
            >
                <PlusIcon />
                <span>Share Your Testimony</span>
            </button>
            
            {approvedTestimonies.map(testimony => (
                <TestimonyCard key={testimony.id} testimony={testimony} />
            ))}

            <ShareTestimonyModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onShare={handleShare}
            />
        </div>
    );
};

export default TestimoniesView;