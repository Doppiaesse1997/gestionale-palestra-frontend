// components/AuthWrapper.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useEffect, ReactNode, useState } from 'react';
import Cookies from 'js-cookie';
import apiClient from "@/lib/apiClient";

interface AuthWrapperProps {
    children: ReactNode;
}

export default function AuthWrapper({ children }: AuthWrapperProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const verifyAuth = async () => {
            try {
                await apiClient.get("/auth/verify");
                setLoading(false);
            }catch (e){
                router.push("/login");
            }
        }
        verifyAuth();
    },[router]);

    if (loading) return <p>Loading...</p>;
    return <>{children}</>;
}