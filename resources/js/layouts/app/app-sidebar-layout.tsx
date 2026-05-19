import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import type { AppLayoutProps } from '@/types';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    const { flash } = usePage<any>().props;
    const [showToast, setShowToast] = useState(true);

    // Apply the night theme to <html> while the dashboard is mounted
    // so that body background and all shadcn/DaisyUI variables use the
    // night palette instead of the default .dark (pure black) values.
    useEffect(() => {
        const root = document.documentElement;
        const previous = root.getAttribute('data-theme');
        root.setAttribute('data-theme', 'night');
        return () => {
            if (previous) {
                root.setAttribute('data-theme', previous);
            } else {
                root.removeAttribute('data-theme');
            }
        };
    }, []);

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setShowToast(true);
            const timer = setTimeout(() => setShowToast(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    return (
        <div className="flex min-h-screen w-full flex-col bg-base-200" data-theme="night">
            <AppShell variant="sidebar" className="flex-1 bg-base-200">
                <AppSidebar />
                <AppContent variant="sidebar" className="overflow-x-hidden">
                    <AppSidebarHeader breadcrumbs={breadcrumbs} />
                    {children}
                </AppContent>
            </AppShell>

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
