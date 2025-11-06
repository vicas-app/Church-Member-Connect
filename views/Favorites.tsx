import React from 'react';
import { SundaySchoolLesson } from '../types';
import LessonCard from '../components/LessonCard';
import { BackIcon } from '../components/Icon';

interface FavoritesViewProps {
    lessons: SundaySchoolLesson[];
    onBack: () => void;
    onSelectLesson: (id: string) => void;
}

const FavoritesView: React.FC<FavoritesViewProps> = ({ lessons, onBack, onSelectLesson }) => {
    return (
        <div className="min-h-screen bg-brand-light text-brand-dark font-sans flex flex-col">
            <header className="bg-brand-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10 border-b border-brand-border">
                <button onClick={onBack} className="text-brand-accent p-2 -ml-2 rounded-full hover:bg-gray-100" aria-label="Go back to lessons">
                    <BackIcon />
                </button>
                <h1 className="text-xl font-bold">Favorite Lessons</h1>
                <div className="w-8" />
            </header>
            <main className="flex-grow p-4 overflow-y-auto no-scrollbar">
                <div className="space-y-4">
                    {lessons.length > 0 ? (
                        lessons.map(lesson => (
                            <LessonCard key={lesson.id} lesson={lesson} onSelect={onSelectLesson} />
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-brand-secondary">You haven't saved any lessons yet.</p>
                            <p className="text-sm text-gray-500 mt-2">Tap the star on a lesson to save it here.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default FavoritesView;
