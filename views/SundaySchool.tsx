import React from 'react';
import { SundaySchoolLesson } from '../types';
import LessonCard from '../components/LessonCard';
import FloatingActionButton from '../components/FloatingActionButton';
import { StarIcon } from '../components/Icon';

interface SundaySchoolViewProps {
    lessons: SundaySchoolLesson[];
    loading: boolean;
    onSelectLesson: (id: string) => void;
    onShowFavorites: () => void;
    userId: string | null;
}

const SundaySchoolView: React.FC<SundaySchoolViewProps> = ({ lessons, loading, onSelectLesson, onShowFavorites, userId }) => {
    if (loading) {
        return <p className="text-center text-brand-secondary">Loading lessons...</p>;
    }
    
    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-brand-secondary">Lessons</h2>
            {lessons.length > 0 ? (
                lessons.map(lesson => (
                    <LessonCard key={lesson.id} lesson={lesson} onSelect={onSelectLesson} />
                ))
            ) : (
                <p className="text-center text-brand-secondary">No lessons found.</p>
            )}
            {userId && (
                <FloatingActionButton onClick={onShowFavorites} ariaLabel="View favorite lessons">
                    <StarIcon filled />
                </FloatingActionButton>
            )}
        </div>
    );
};

export default SundaySchoolView;