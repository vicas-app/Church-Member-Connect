import React from 'react';
import { SundaySchoolLesson } from '../types';
import { StarIcon, BookOpenIcon } from '../components/Icon';

interface LessonDetailViewProps {
    lesson: SundaySchoolLesson;
    isFavorite: boolean;
    onToggleFavorite: (id: string) => void;
    userId: string | null;
}

const LessonDetailView: React.FC<LessonDetailViewProps> = ({ lesson, isFavorite, onToggleFavorite, userId }) => {
    return (
        <div className="bg-brand-white rounded-lg shadow-md border border-brand-border p-6 space-y-4">
            <div>
                <p className="text-brand-accent font-semibold">{lesson.topic}</p>
                <h1 className="text-3xl font-bold text-brand-dark">{lesson.title}</h1>
                <p className="text-brand-secondary mt-1">{lesson.bibleReading}</p>
            </div>
            
            {lesson.memoryVerse && (
                <div className="bg-brand-light border-l-4 border-brand-accent p-4 rounded-r-lg my-4">
                    <h3 className="font-semibold text-brand-secondary mb-2 flex items-center gap-2">
                        <BookOpenIcon />
                        Memory Verse
                    </h3>
                    <blockquote className="text-brand-dark italic">
                        "{lesson.memoryVerse}"
                    </blockquote>
                </div>
            )}

            <div className="border-t border-brand-border pt-4">
                <div 
                    className="text-brand-secondary leading-relaxed" 
                    dangerouslySetInnerHTML={{ __html: lesson.body }}
                />
            </div>

            {userId && (
                 <div className="pt-4">
                    <button
                        onClick={() => onToggleFavorite(lesson.id)}
                        className={`w-full font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors ${
                            isFavorite 
                                ? 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500'
                                : 'bg-brand-accent hover:bg-brand-accent-dark text-white'
                        }`}
                    >
                        <StarIcon filled={isFavorite} />
                        <span>{isFavorite ? 'Saved as Favorite' : 'Save as Favorite'}</span>
                    </button>
                </div>
            )}
        </div>
    );
};

export default LessonDetailView;