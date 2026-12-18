'use client'

import { useAuth } from '@/resources'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

interface AuthenticatedpageProps {
    children: React.ReactNode
}

export const AuthenticatedPage: React.FC<AuthenticatedpageProps> = ({ children }) => {

    const auth = useAuth();
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        const valid = auth.isSessionValid();
        setIsAuthenticated(valid);

        if (!valid) {
            router.replace('/login');
        }
    }, [router]);

    if (isAuthenticated === null) {
        return null;
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <>
            {children}
        </>
    )
}