/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { WebsiteSetting } from '@/types/home';

interface WebsiteSettingContextType {
    settings: WebsiteSetting | null;
    updateSettings: (settings: WebsiteSetting) => void;
    clearSettings: () => void;
}

const WebsiteSettingContext = createContext<WebsiteSettingContextType | undefined>(undefined);

export function WebsiteSettingProvider({ children }: { children: ReactNode }) {
    const [settingsData, setSettingsData] = useState<WebsiteSetting | null>(null);

    useEffect(() => {
        try {
            const storedSettings = localStorage.getItem('website_settings');
            setSettingsData(storedSettings ? JSON.parse(storedSettings) : null);
        } catch (error) {
            setSettingsData(null);
        }
    }, []);

    const updateSettings = (settings: WebsiteSetting) => {
        localStorage.setItem('website_settings', JSON.stringify(settings));
        setSettingsData(settings);
    };

    const clearSettings = () => {
        localStorage.removeItem('website_settings');
        setSettingsData(null);
    };

    const value = {
        settings: settingsData,
        updateSettings,
        clearSettings
    };

    return <WebsiteSettingContext.Provider value={value}>{children}</WebsiteSettingContext.Provider>;
}

export function useWebsiteSetting() {
    const context = useContext(WebsiteSettingContext);
    if (context === undefined) {
        throw new Error('useWebsiteSetting must be used within a WebsiteSettingProvider');
    }
    return context;
}