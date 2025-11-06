import React, { useState, useEffect } from 'react';
import { CalendarEvent } from '../types';
import { db } from '../services/firebase';
import { ref, onValue } from 'firebase/database';

const CategoryBadge: React.FC<{ category: CalendarEvent['category'] }> = ({ category }) => {
    const styles: { [key: string]: string } = {
        'Service': 'bg-blue-100 text-blue-800',
        'Meeting': 'bg-purple-100 text-purple-800',
        'Community': 'bg-teal-100 text-teal-800',
    };
    const categoryStyle = styles[category] || 'bg-gray-100 text-gray-800';
    return <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${categoryStyle}`}>{category}</span>;
};

const EventCard: React.FC<{ event: CalendarEvent }> = ({ event }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const timeFormat: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit', hour12: true };

    return (
        <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full text-left bg-brand-white rounded-lg shadow-sm border border-brand-border overflow-hidden transition-all duration-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-brand-accent"
            aria-expanded={isExpanded}
        >
            <div className="p-4 flex space-x-4 items-start">
                <div className="text-center border-r border-brand-border pr-4 flex-shrink-0">
                    <p className="text-brand-accent font-bold text-lg">{event.startDate.toLocaleString('default', { month: 'short' }).toUpperCase()}</p>
                    <p className="text-brand-dark font-bold text-3xl">{event.startDate.getDate()}</p>
                </div>
                <div className="flex-grow">
                    <h3 className="font-bold text-brand-dark text-md">{event.title}</h3>
                    <p className="text-brand-secondary text-sm">{event.startDate.toLocaleTimeString([], timeFormat)} - {event.endDate.toLocaleTimeString([], timeFormat)}</p>
                    <div className="mt-2">
                        <CategoryBadge category={event.category} />
                    </div>
                </div>
                <div className="flex-shrink-0 self-center">
                    <svg className={`w-5 h-5 text-brand-secondary transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
            {isExpanded && event.description && (
                <div className="px-4 pb-4 border-t border-brand-border pt-2">
                    <p className="text-brand-secondary text-sm whitespace-pre-wrap">{event.description}</p>
                </div>
            )}
        </button>
    );
};

interface CalendarViewProps {
    churchId: string;
}

const CalendarView: React.FC<CalendarViewProps> = ({ churchId }) => {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!churchId) {
            setLoading(false);
            setEvents([]);
            return;
        }

        setLoading(true);
        const eventsRef = ref(db, `churches/${churchId}/events`);
        const unsubscribe = onValue(eventsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const eventsArray: CalendarEvent[] = Object.keys(data).map((key: string) => ({
                    id: key,
                    ...data[key],
                    startDate: new Date(data[key].startDate),
                    endDate: new Date(data[key].endDate),
                }));

                const oneMonthAgo = new Date();
                oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

                const recentEvents = eventsArray.filter(event => 
                    event.startDate.getTime() >= oneMonthAgo.getTime()
                );

                const sortedEvents = recentEvents.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
                setEvents(sortedEvents);
            } else {
                setEvents([]);
            }
            setLoading(false);
        }, (error) => {
            console.error("Error fetching events:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [churchId]);

    if (loading) {
        return <p className="text-center text-brand-secondary">Loading events...</p>;
    }

    return (
        <div className="space-y-4">
            {events.length > 0 ? (
                events.map(event => (
                    <EventCard key={event.id} event={event} />
                ))
            ) : (
                <p className="text-center text-brand-secondary">No upcoming events found.</p>
            )}
        </div>
    );
};

export default CalendarView;