/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { User } from '@/types/auth';
import { createContext, useContext, ReactNode, useEffect, useState, Dispatch, SetStateAction } from 'react';
import { setAuthContext } from '@/lib/axiosClient';

interface AuthContextType {
    isAuthenticated: boolean;
    user: User | null;
    token: string | null;
    login: (token: string, user: any) => void;
    logout: () => void;
    setLoading: Dispatch<SetStateAction<boolean>>;
    loading: boolean;
    setCartOpen: Dispatch<SetStateAction<boolean>>;
    cartOpen: boolean;
    setUser: Dispatch<SetStateAction<User | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authData, setAuthData] = useState<{
        isAuthenticated: boolean;
        user: User | null;
        token: string | null;
    }>({
        isAuthenticated: false,
        user: null,
        token: ''
    });

    const [loading, setLoading] = useState(false);
    const [cartOpen,setCartOpen]=useState(false)

    useEffect(() => {
        setAuthContext({ logout });
    }, []);

    useEffect(() => {
        try {
            const storedToken = localStorage.getItem('token') || '';
            const storedUser = localStorage.getItem('user');

            setAuthData({
                isAuthenticated: !!storedToken,
                user: storedUser ? JSON.parse(storedUser) : null,
                token: storedToken
            });
        } catch (error: any) {
            setAuthData({
                isAuthenticated: false,
                user: null,
                token: ''
            });
        }
    }, []);

    const login = (token: string, userData: any) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setAuthData({
            isAuthenticated: true,
            user: userData,
            token
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setAuthData({
            isAuthenticated: false,
            user: null,
            token: ''
        });
    };

   
    const setUser: Dispatch<SetStateAction<User | null>> = (newUser) => {
        setAuthData((prev) => ({
            ...prev,
            user: typeof newUser === 'function' ? newUser(prev.user) : newUser
        }));
    };

    const value: AuthContextType = {
        ...authData,
        login,
        logout,
        loading,
        setLoading,
        setUser ,
        cartOpen,
        setCartOpen
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
