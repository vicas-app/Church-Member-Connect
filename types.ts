export enum View {
    SUNDAY_SCHOOL = 'SUNDAY_SCHOOL',
    CALENDAR = 'CALENDAR',
}

export interface ChurchInfo {
    name: string;
    logoUrl: string;
    phone?: string;
    abbreviation?: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'Admin' | 'Worker' | 'Member';
    avatarUrl: string;
    joinDate: string;
}

export interface Testimony {
    id: string;
    userName: string;
    title: string;
    content: string;
    date: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

export interface PrayerRequest {
    id:string;
    userName: string;
    request: string;
    date: string;
    isAnonymous: boolean;
    isPrayedFor: boolean;
}

export interface CalendarEvent {
    id: string;
    title: string;
    description?: string;
    startDate: Date;
    endDate: Date;
    category: string;
}

export interface SundaySchoolLesson {
    id: string;
    title: string;
    topic: string;
    bibleReading: string;
    body: string;
    memoryVerse?: string;
    hidden?: boolean;
    date: string;
}

export interface Donation {
    id: string;
    userId: string; // Changed from userName to link to a user
    amount: number;
    type: 'Offering' | 'Tithing';
    date: string;
}