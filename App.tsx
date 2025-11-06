
import React, { useState, useCallback, useEffect } from 'react';
import BottomNav from './components/BottomNav';
import { View, SundaySchoolLesson, ChurchInfo } from './types';
import SundaySchoolView from './views/SundaySchool';
import CalendarView from './views/Calendar';
import LessonDetailView from './views/LessonDetail';
import { BackIcon, LogoutIcon } from './components/Icon';
import { db } from './services/firebase';
import { ref, onValue, set, remove, get } from 'firebase/database';
import ChurchIdModal from './components/ChurchIdModal';
import SplashScreen from './components/SplashScreen';
import ChurchInfoModal from './components/ChurchInfoModal';
import FavoritesView from './views/Favorites';

const viewTitles: { [key in View]: string } = {
    [View.SUNDAY_SCHOOL]: 'Sunday School',
    [View.CALENDAR]: 'Event Calendar',
};

const App: React.FC = () => {
    const [churchId, setChurchId] = useState<string | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [churchInfo, setChurchInfo] = useState<ChurchInfo | null>(null);
    const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'error'>('idle');
    const [activeView, setActiveView] = useState<View>(View.CALENDAR);
    const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
    
    const [lessons, setLessons] = useState<SundaySchoolLesson[]>([]);
    const [favoriteLessonIds, setFavoriteLessonIds] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [isChurchInfoModalOpen, setChurchInfoModalOpen] = useState(false);
    const [isFavoritesViewVisible, setFavoritesViewVisible] = useState(false);

    const handleLogout = useCallback(() => {
        setChurchId(null);
        setUserId(null);
        setChurchInfo(null);
        localStorage.removeItem('churchId');
        localStorage.removeItem('userId');
        setActiveView(View.CALENDAR);
        setSelectedLessonId(null);
        setFavoritesViewVisible(false);
        setLoading(false);
    }, []);

    useEffect(() => {
        const initializeApp = async () => {
            const params = new URLSearchParams(window.location.search);
            const urlChurchId = params.get('churchid');
            const urlUid = params.get('uid');

            let finalChurchId: string | null = null;
            let finalUserId: string | null = null;

            if (urlChurchId) {
                // Case 1: Church ID is in the URL. This takes highest precedence.
                finalChurchId = urlChurchId;
                finalUserId = urlUid;
            } else {
                // Case 2: No Church ID in URL, check local storage.
                const savedChurchId = localStorage.getItem('churchId');
                if (savedChurchId) {
                    // Validate the stored ID before using it to prevent loading a stale session.
                    const churchRef = ref(db, `churches/${savedChurchId}`);
                    try {
                        const snapshot = await get(churchRef);
                        if (snapshot.exists()) {
                            finalChurchId = savedChurchId;
                            finalUserId = localStorage.getItem('userId');
                        }
                    } catch (e) {
                        console.error("Error validating stored church ID", e);
                        // In case of error, treat the stored ID as invalid.
                    }
                }
            }

            if (finalChurchId) {
                // A valid church ID was found from either the URL or validated storage.
                // Set state and update storage to ensure consistency.
                setChurchId(finalChurchId);
                localStorage.setItem('churchId', finalChurchId);

                if (finalUserId) {
                    setUserId(finalUserId);
                    localStorage.setItem('userId', finalUserId);
                } else {
                    setUserId(null);
                    localStorage.removeItem('userId');
                }
                // The main data-loading effect will now take over. `loading` is true by
                // default, so the splash screen will show until data is loaded.
            } else {
                // No valid church ID found. Clear any stale data and show the connect modal.
                localStorage.removeItem('churchId');
                localStorage.removeItem('userId');
                setChurchId(null);
                setUserId(null);
                setLoading(false);
            }
        };

        initializeApp();
    }, []); // This effect should only run once on initial application load.


    useEffect(() => {
        if (!churchId) {
            return;
        }

        setLoading(true);
        setChurchInfo(null);
        setLessons([]);

        // Store unsubscribe functions to be called on cleanup
        const unsubscribers: { [key: string]: () => void } = {};

        const churchInfoRef = ref(db, `churches/${churchId}`);
        unsubscribers.churchInfo = onValue(churchInfoRef, (snapshot) => {
            const data = snapshot.val();
            if (snapshot.exists() && data.name && data.logoUrl) {
                setChurchInfo({ 
                    name: data.name, 
                    logoUrl: data.logoUrl,
                    phone: data.phone,
                    abbreviation: data.abbreviation
                });

                // Now that church info is loaded, fetch lessons and other data
                const lessonsRef = ref(db, `churches/${churchId}/lessons`);
                unsubscribers.lessons = onValue(lessonsRef, (lessonSnapshot) => {
                    const lessonData = lessonSnapshot.val();
                    if (lessonData) {
                        const lessonsArray: SundaySchoolLesson[] = Object.keys(lessonData)
                            .map((key: string) => ({
                                id: key,
                                ...lessonData[key],
                            }))
                            .filter(lesson => !lesson.hidden) // Filter out hidden lessons
                            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // Sort by date, newest first

                        setLessons(lessonsArray);
                    } else {
                        setLessons([]);
                    }
                    setLoading(false); // Stop loading only after lessons are also fetched
                }, (error) => {
                    console.error("Error fetching lessons:", error);
                    setLoading(false);
                });

                if (userId) {
                    const favoritesRef = ref(db, `churches/${churchId}/favorites/${userId}`);
                    unsubscribers.favorites = onValue(favoritesRef, (favSnapshot) => {
                        const favData = favSnapshot.val();
                        setFavoriteLessonIds(favData ? Object.keys(favData) : []);
                    });
                } else {
                    setFavoriteLessonIds([]);
                }

            } else {
                console.warn(`Church data missing for ID: ${churchId}`);
                handleLogout();
            }
        }, (error) => {
            console.error("Error fetching church info:", error);
            handleLogout();
        });

        return () => {
            // Call all unsubscribe functions
            Object.values(unsubscribers).forEach(unsubscribe => {
                if (typeof unsubscribe === 'function') {
                    unsubscribe();
                }
            });
        };

    }, [churchId, userId, handleLogout]);

    const handleSelectLesson = (lessonId: string) => {
        setSelectedLessonId(lessonId);
    };

    const handleBack = () => {
        setSelectedLessonId(null);
    };

    const handleToggleFavorite = (lessonId: string) => {
        if (!churchId || !userId) return;
        const isFavorite = favoriteLessonIds.includes(lessonId);
        const favoriteRef = ref(db, `churches/${churchId}/favorites/${userId}/${lessonId}`);
        if (isFavorite) {
            remove(favoriteRef);
        } else {
            set(favoriteRef, true);
        }
    };

    const handleConnect = async (id: string) => {
        setConnectionStatus('connecting');
        try {
            const churchRef = ref(db, `churches/${id}`);
            const snapshot = await get(churchRef);
            if (snapshot.exists()) {
                setLoading(true);
                setChurchId(id);
                localStorage.setItem('churchId', id);
                setConnectionStatus('idle');
            } else {
                setConnectionStatus('error');
            }
        } catch (error) {
            console.error("Firebase connection error:", error);
            setConnectionStatus('error');
        }
    };

    const renderView = useCallback(() => {
        if (!churchId) return null;

        switch (activeView) {
            case View.SUNDAY_SCHOOL:
                return <SundaySchoolView 
                    lessons={lessons} 
                    loading={loading} 
                    onSelectLesson={handleSelectLesson} 
                    onShowFavorites={() => setFavoritesViewVisible(true)}
                    userId={userId}
                />;
            case View.CALENDAR:
                return <CalendarView churchId={churchId} />;
            default:
                return <CalendarView churchId={churchId} />;
        }
    }, [activeView, lessons, loading, churchId, userId, handleSelectLesson]);

    const selectedLesson = lessons.find(lesson => lesson.id === selectedLessonId);
    const favoriteLessons = lessons.filter(lesson => favoriteLessonIds.includes(lesson.id));

    if (loading) {
        return <SplashScreen churchInfo={churchInfo} />;
    }

    if (!churchId) {
        return <ChurchIdModal onConnect={handleConnect} status={connectionStatus} />;
    }

    if (selectedLesson) {
        return (
            <div className="min-h-screen bg-brand-light text-brand-dark font-sans flex flex-col">
                <header className="bg-brand-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10 border-b border-brand-border">
                    <button onClick={handleBack} className="text-brand-accent p-2 -ml-2 rounded-full hover:bg-gray-100" aria-label="Go back">
                        <BackIcon />
                    </button>
                    <h1 className="text-lg font-bold truncate px-2">{selectedLesson.title}</h1>
                    <button onClick={handleLogout} className="text-brand-secondary hover:text-brand-dark p-2 -mr-2 rounded-full hover:bg-gray-100" aria-label="Log Out">
                        <LogoutIcon />
                    </button>
                </header>
                <main className="flex-grow p-4 overflow-y-auto no-scrollbar">
                    <LessonDetailView
                        lesson={selectedLesson}
                        isFavorite={favoriteLessonIds.includes(selectedLesson.id)}
                        onToggleFavorite={handleToggleFavorite}
                        userId={userId}
                    />
                </main>
            </div>
        );
    }

    if (isFavoritesViewVisible) {
        return <FavoritesView 
            lessons={favoriteLessons}
            onBack={() => setFavoritesViewVisible(false)}
            onSelectLesson={handleSelectLesson}
        />
    }

    return (
        <div className="min-h-screen bg-brand-light text-brand-dark font-sans flex flex-col">
            <header className="bg-brand-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10 border-b border-brand-border">
                <button onClick={() => setChurchInfoModalOpen(true)} className="focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-full" aria-label="View church information">
                    {churchInfo?.logoUrl ? (
                        <img src={churchInfo.logoUrl} alt="Church Logo" className="h-8 w-8 rounded-full object-cover" />
                    ) : (
                        <div className="w-8" /> // Keep a spacer if no logo
                    )}
                </button>
                <h1 className="text-xl font-bold">{churchInfo?.abbreviation || churchInfo?.name || viewTitles[activeView]}</h1>
                <button onClick={handleLogout} className="text-brand-secondary hover:text-brand-dark p-2 -mr-2 rounded-full hover:bg-gray-100" aria-label="Log Out">
                    <LogoutIcon />
                </button>
            </header>
            
            <main className="flex-grow p-4 pb-24 overflow-y-auto no-scrollbar">
                {renderView()}
            </main>

            <BottomNav activeView={activeView} setActiveView={setActiveView} />

            <ChurchInfoModal 
                isOpen={isChurchInfoModalOpen}
                onClose={() => setChurchInfoModalOpen(false)}
                churchInfo={churchInfo}
            />
        </div>
    );
};

export default App;
