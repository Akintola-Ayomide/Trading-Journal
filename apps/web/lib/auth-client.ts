"use client"

import { useState, useEffect } from "react"

// JWT-based authentication client
// Tokens are stored in HTTP-only cookies by the server

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "").replace("/api", "").replace(/\/$/, "");

if (!API_BASE && process.env.NODE_ENV === 'development') {
    console.warn("⚠️ NEXT_PUBLIC_API_URL is not set for AuthClient!");
}


export const authClient = {
    signUp: {
        email: async (data: { email: string; password: string; name?: string }) => {
            const response = await fetch(`${API_BASE}/api/auth/sign-up/email`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({ error: 'Unknown error' }));
                throw new Error(error.error || `Signup failed: ${response.status}`);
            }

            return response.json();
        },
    },
    signIn: {
        email: async (data: { email: string; password: string }) => {
            const response = await fetch(`${API_BASE}/api/auth/sign-in/email`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({ error: 'Unknown error' }));
                throw new Error(error.error || `Login failed: ${response.status}`);
            }

            return response.json();
        },
    },
    signOut: async () => {
        const response = await fetch(`${API_BASE}/api/auth/sign-out`, {
            method: 'POST',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Logout failed');
        }

        return response.json();
    },
    getSession: async () => {
        const response = await fetch(`${API_BASE}/api/auth/get-session`, {
            credentials: 'include',
        });

        if (!response.ok) {
            return null;
        }

        const data = await response.json();
        return data.user ? { session: null, user: data.user } : null;
    },
    useSession: () => {
        const [data, setData] = useState<{ data: any; isPending: boolean; error: any }>({
            data: null,
            isPending: true,
            error: null,
        });

        useEffect(() => {
            let isMounted = true;
            const fetchSession = async () => {
                try {
                    const sessionData = await authClient.getSession();
                    if (isMounted) {
                        setData({ data: sessionData, isPending: false, error: null });
                    }
                } catch (error) {
                    if (isMounted) {
                        setData({ data: null, isPending: false, error: error });
                    }
                }
            };

            fetchSession();
            return () => { isMounted = false; };
        }, []);

        return data;
    },
    updateUser: async (data: { name: string; image?: string }) => {
        // Mock update as backend doesn't have an endpoint for this yet
        return Promise.resolve({ user: data });
    },
};
