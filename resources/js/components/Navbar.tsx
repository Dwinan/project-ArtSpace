import React, { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { login, logout, register } from '@/routes';
import type { User } from '@/types/auth';

type SharedProps = {
    auth: {
        user: User | null;
    };
    [key: string]: unknown;
};

export default function Navbar() {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

    return (
        <div className="navbar bg-base-100 shadow-sm px-3 md:px-12 sticky top-0 z-50 border-b border-base-300">
            <div className="flex-1">
                <Link href="/explore" className="text-xl md:text-2xl font-black tracking-tighter text-primary">
                    ART<span className="text-base-content">SPACE</span>
                </Link>
            </div>

            <div className="flex-none justify-end mr-2 md:mr-4">
                {/* Desktop search input */}
                <div className="form-control hidden md:block">
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.target as HTMLFormElement);
                        router.get('/explore', { search: formData.get('search') });
                    }}>
                        <input
                            type="text"
                            name="search"
                            defaultValue={new URLSearchParams(window.location.search).get('search') || ''}
                            placeholder="Cari artist atau gaya art..."
                            className="input input-bordered border rounded-lg bg-base-200 w-64"
                        />
                    </form>
                </div>
                {/* Mobile search icon */}
                <button 
                    className="btn btn-ghost btn-sm btn-circle md:hidden"
                    onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                </button>
            </div>

            <div className="flex-none gap-3">
                {user ? (
                    <>
                        <Link
                            href="/dashboard"
                            className="btn btn-primary btn-sm px-4 gap-2 hidden md:inline-flex"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2V7zM13 7a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2V7zM3 15a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4zM13 15a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4z" />
                            </svg>
                            Dashboard
                        </Link>
                        <div className="dropdown dropdown-end">
                            <Link
                                href={`/${user.username}`}
                                tabIndex={0}
                                className="btn btn-ghost btn-sm gap-2 px-3"
                            >
                                <div className="avatar placeholder cursor-pointer">
                                    {user.avatar_path ? (
                                        <div className="w-7 h-7 rounded-full overflow-hidden">
                                            <img src={`/storage/${user.avatar_path}`} alt="Avatar" className="object-cover w-full h-full" />
                                        </div>
                                    ) : (
                                        <div className="bg-primary text-primary-content rounded-full w-7 h-7 flex items-center justify-center">
                                            <span className="text-xs font-bold leading-none">
                                                {user.name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <span className="hidden md:inline text-sm font-medium">{user.name}</span>
                            </Link>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-lg border border-base-300">
                                <li className="menu-title text-xs px-2 py-1 opacity-60">{user.email}</li>
                                {/* Mobile-only Dashboard link */}
                                <li className="md:hidden">
                                    <Link href="/dashboard" className="text-sm">Dashboard</Link>
                                </li>
                                <li>
                                    <Link href={`/${user.username}`} className="text-sm">My Profile</Link>
                                </li>

                                <div className="divider my-1"></div>
                                <li>
                                    <Link
                                        href={logout.url()}
                                        method="post"
                                        as="button"
                                        className="text-sm text-error"
                                    >
                                        Log out
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </>

                ) : (
                    <>
                        <Link
                            href={login.url()}
                            className="btn btn-ghost btn-sm px-4"
                        >
                            Log in
                        </Link>
                        <Link
                            href={register.url()}
                            className="btn btn-primary btn-sm px-5"
                        >
                            Sign up
                        </Link>
                    </>
                )}
            </div>

            {/* Mobile Search Dropdown */}
            {isMobileSearchOpen && (
                <div className="absolute top-full left-0 w-full p-3 bg-base-100 border-b border-base-300 md:hidden z-40 shadow-sm">
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.target as HTMLFormElement);
                        setIsMobileSearchOpen(false);
                        router.get('/explore', { search: formData.get('search') });
                    }}>
                        <input
                            type="text"
                            name="search"
                            defaultValue={new URLSearchParams(window.location.search).get('search') || ''}
                            placeholder="Cari artist atau gaya art..."
                            className="input input-bordered w-full bg-base-200"
                            autoFocus
                        />
                    </form>
                </div>
            )}
        </div>
    );
}
