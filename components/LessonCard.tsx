import React from 'react';
import { SundaySchoolLesson } from '../types';

const LessonCard: React.FC<{ lesson: SundaySchoolLesson; onSelect: (id: string) => void; }> = ({ lesson, onSelect }) => (
    <button onClick={() => onSelect(lesson.id)} className="w-full text-left bg-brand-white rounded-lg shadow-sm border border-brand-border p-4 hover:bg-gray-50 transition-colors duration-200">
        <h3 className="font-bold text-brand-dark text-lg">{lesson.title}</h3>
        <p className="text-brand-accent font-semibold text-sm">{lesson.topic}</p>
        <p className="text-brand-secondary text-sm mt-1">{lesson.bibleReading}</p>
        <p className="text-gray-500 text-xs mt-2">Scheduled for: {new Date(lesson.date).toLocaleDateString()}</p>
    </button>
);

export default LessonCard;
