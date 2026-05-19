import React, { ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { login, logout, register } from '@/routes';
import Navbar from '@/components/Navbar';
import type { User } from '@/types/auth';

type SharedProps = {
    auth: {
        user: User | null;
    };
    flash?: {
        success?: string | null;
        error?: string | null;
    };
    [key: string]: unknown;
};

export default function MainLayout({ children }: { children: ReactNode }) {
    const { auth, flash } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;
    
    const [showToast, setShowToast] = React.useState(true);

    React.useEffect(() => {
        if (flash?.success || flash?.error) {
            setShowToast(true);
            const timer = setTimeout(() => setShowToast(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    return (
        <div className="min-h-screen bg-base-200 overflow-x-hidden" data-theme="night">
            {/* Navbar */}
            <Navbar />

            {/* Konten Halaman */}
            <main className="p-3 md:p-8">
                {children}
            </main>

            {/* Footer Sederhana */}
            <footer className="footer footer-center p-6 md:p-10 bg-base-100 text-base-content mt-10">
                <aside>
                    <p className="font-bold">ArtSpace Marketplace</p>
                    <p>Copyright © 2026 - All right reserved</p>
                </aside>
            </footer>

            {/* Global Toast Notifications */}
            {showToast && (flash?.success || flash?.error) && (
                <div className="toast toast-top toast-center z-[100] animate-in fade-in slide-in-from-top-5">
                    {flash.success && (
                        <div className="alert alert-success shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6 text-success-content" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span className="text-success-content">{flash.success}</span>
                        </div>
                    )}
                    {flash.error && (
                        <div className="alert alert-error shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6 text-error-content" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span className="text-error-content">{flash.error}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}