'use client';

import React, { createContext, useContext, useState } from 'react';

type LocationContextType = {
    location: { country: string; city: string };
    setLocation: (location: { country: string; city: string }) => void;
    iftarTime: string;
    setIftarTime: (time: string) => void;
    timeUntilIftar: string;
    setTimeUntilIftar: (time: string) => void;
};

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider = ({ children }: { children: React.ReactNode }) => {
    const [location, setLocation] = useState({ country: 'Bangladesh', city: 'Dhaka' });
    const [iftarTime, setIftarTime] = useState('');
    const [timeUntilIftar, setTimeUntilIftar] = useState('');

    return (
        <LocationContext.Provider value={{
            location,
            setLocation,
            iftarTime,
            setIftarTime,
            timeUntilIftar,
            setTimeUntilIftar
        }}>
            {children}
        </LocationContext.Provider>
    );
};

export const useLocation = () => {
    const context = useContext(LocationContext);
    if (!context) {
        throw new Error('useLocation must be used within a LocationProvider');
    }
    return context;
};