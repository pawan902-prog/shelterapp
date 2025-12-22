'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
    isAuthenticated: boolean;
    user: { name: string; role: string; initials: string } | null;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<{ name: string; role: string; initials: string } | null>(null);

    // Check for existing session on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const authStatus = localStorage.getItem('isAuthenticated');
            const userData = localStorage.getItem('user');

            if (authStatus === 'true' && userData) {
                setIsAuthenticated(true);
                setUser(JSON.parse(userData));
            }
        }
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        // Simple authentication - in production, this would call an API
        // For demo purposes, accept any email/password
        if (email && password) {
            const userData = {
                name: 'Admin User',
                role: 'Super Admin',
                initials: 'AD',
            };

            setIsAuthenticated(true);
            setUser(userData);

            if (typeof window !== 'undefined') {
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('user', JSON.stringify(userData));
            }

            return true;
        }
        return false;
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);

        if (typeof window !== 'undefined') {
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('user');
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

