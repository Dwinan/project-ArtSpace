import React, { useState, useRef, useEffect } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/layouts/MainLayout';
import ProductModal from '@/components/product-modal';
import ImageCropModal from '@/components/ImageCropModal';

interface Creator {
    id: number;
    name: string;
    username: string;
    avatar_path?: string | null;
    cover_path?: string | null;
    bio?: string | null;
    services?: any[];
    portfolios?: any[];
    projects?: any[];
}

interface PublicProfileProps {
    creator: Creator;
    isOwner: boolean;
}

type SharedProps = {
    auth: { user: any };
    [key: string]: unknown;
};

function EditProfileModal({
    creator,
    email,
    onClose,
}: {
    creator: Creator;
    email: string;
    onClose: () => void;
}) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        name: creator.name,
        username: creator.username,
        email,
        bio: creator.bio ?? '',
        avatar: null as File | null,
        cover: null as File | null,
        _method: 'patch',
    });

    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [coverPreview, setCoverPreview] = useState<string | null>(null);
    const [coverToCrop, setCoverToCrop] = useState<string | null>(null);
    
    const avatarInputRef = useRef<HTMLInputElement>(null);
    const coverInputRef = useRef<HTMLInputElement>(null);

    // Cleanup object URLs to avoid memory leaks
    useEffect(() => {
        return () => {
            if (avatarPreview) URL.revokeObjectURL(avatarPreview);
            if (coverPreview) URL.revokeObjectURL(coverPreview);
        };
    }, [avatarPreview, coverPreview]);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('avatar', file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Open crop modal instead of setting it immediately
            setCoverToCrop(URL.createObjectURL(file));
        }
        // Clear input so selecting the same file again works
        if (e.target) {
            e.target.value = '';
        }
    };

    const handleCroppedCover = (croppedFile: File) => {
        setData('cover', croppedFile);
        setCoverPreview(URL.createObjectURL(croppedFile));
        setCoverToCrop(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/profile', {
            preserveScroll: true,
            onSuccess: () => onClose(),
        });
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative z-10 w-full max-w-lg bg-[#1a1a2e] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-white/60 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <h2 className="text-white font-semibold text-sm">Edit profile</h2>
                    <button
                        type="submit"
                        form="edit-profile-form"
                        disabled={processing}
                        className="text-white font-semibold text-sm hover:opacity-80 transition-opacity disabled:opacity-50"
                    >
                        {processing ? 'Saving…' : 'Done'}
                    </button>
                </div>

                {/* Cover area */}
                <div className="relative">
                    <input 
                        type="file" 
                        ref={coverInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={handleCoverChange} 
                    />
                    <div 
                        className="h-36 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 relative cursor-pointer group"
                        onClick={() => coverInputRef.current?.click()}
                    >
                        {coverPreview ? (
                            <img
                                src={coverPreview}
                                alt="Cover Preview"
                                className="w-full h-full object-cover"
                            />
                        ) : creator.cover_path ? (
                            <img
                                src={`/storage/${creator.cover_path}`}
                                alt="Cover"
                                className="w-full h-full object-cover"
                            />
                        ) : null}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                            <button
                                type="button"
                                className="flex items-center gap-1.5 bg-black/60 hover:bg-black/80 text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                            >
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                </svg>
                                Change Cover
                            </button>
                        </div>
                    </div>

                    {/* Avatar over cover */}
                    <div className="absolute -bottom-12 left-6">
                        <input 
                            type="file" 
                            ref={avatarInputRef} 
                            className="hidden" 
                            accept="image/*" 
                            onChange={handleAvatarChange} 
                        />
                        <div 
                            className="relative group cursor-pointer"
                            onClick={() => avatarInputRef.current?.click()}
                        >
                            <div className="w-24 h-24 rounded-full ring-4 ring-[#1a1a2e] overflow-hidden bg-indigo-700 flex items-center justify-center relative">
                                {avatarPreview ? (
                                    <img
                                        src={avatarPreview}
                                        alt="Avatar Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : creator.avatar_path ? (
                                    <img
                                        src={`/storage/${creator.avatar_path}`}
                                        alt={creator.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-white text-3xl font-bold">
                                        {creator.name.charAt(0).toUpperCase()}
                                    </span>
                                )}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form fields */}
                <form id="edit-profile-form" onSubmit={handleSubmit} className="px-6 pt-16 pb-6 space-y-5">
                    {/* Username */}
                    <div className="space-y-1.5">
                        <label className="block text-white/60 text-xs font-medium uppercase tracking-wider">
                            Username
                        </label>
                        <div className="flex items-center gap-0 bg-white/5 border border-white/10 rounded-xl overflow-hidden focus-within:border-indigo-500/60 transition-colors">
                            <span className="px-3 py-3 text-white/40 text-sm border-r border-white/10 bg-white/5 select-none whitespace-nowrap">
                                ArtSpace.co/
                            </span>
                            <input
                                type="text"
                                value={data.username}
                                onChange={(e) => setData('username', e.target.value)}
                                className="flex-1 bg-transparent px-3 py-3 text-white text-sm placeholder-white/30 outline-none"
                                placeholder="username"
                            />
                        </div>
                        {errors.username && (
                            <p className="text-red-400 text-xs">{errors.username}</p>
                        )}
                        <p className="text-white/30 text-xs">
                            Updating your username will also update your profile URL.
                        </p>
                    </div>

                    {/* Display name */}
                    <div className="space-y-1.5">
                        <label className="block text-white/60 text-xs font-medium uppercase tracking-wider">
                            Display name
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-indigo-500/60 transition-colors"
                            placeholder="Your display name"
                        />
                        {errors.name && (
                            <p className="text-red-400 text-xs">{errors.name}</p>
                        )}
                    </div>

                    {/* Bio */}
                    <div className="space-y-1.5">
                        <label className="block text-white/60 text-xs font-medium uppercase tracking-wider">
                            Bio
                        </label>
                        <textarea
                            value={data.bio}
                            onChange={(e) => setData('bio', e.target.value)}
                            rows={4}
                            maxLength={500}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-indigo-500/60 transition-colors resize-none"
                            placeholder="Tell people a little about yourself…"
                        />
                        <div className="flex justify-between items-center">
                            {errors.bio && (
                                <p className="text-red-400 text-xs">{errors.bio}</p>
                            )}
                            <p className="text-white/30 text-xs ml-auto">
                                {data.bio.length}/500
                            </p>
                        </div>
                    </div>

                    {recentlySuccessful && (
                        <p className="text-green-400 text-sm text-center">Profile updated!</p>
                    )}
                </form>
            </div>

            {/* Crop Modal Rendering over the Edit Profile Modal */}
            {coverToCrop && (
                <ImageCropModal
                    imageSrc={coverToCrop}
                    aspectRatio={21 / 9} // Banner aspect ratio
                    onClose={() => setCoverToCrop(null)}
                    onCropCompleteAction={handleCroppedCover}
                />
            )}
        </div>
    );
}

export default function PublicProfile({ creator, isOwner }: PublicProfileProps) {
    const { auth } = usePage<SharedProps>().props;
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const userEmail = auth?.user?.email ?? '';

    return (
        <MainLayout>
            <Head title={`${creator.name} (@${creator.username})`} />

            <ProductModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />

            {showEditModal && (
                <EditProfileModal
                    creator={creator}
                    email={userEmail}
                    onClose={() => setShowEditModal(false)}
                />
            )}

            {/* Profile Header */}
            <div className="bg-base-200 rounded-2xl overflow-hidden mb-8">
                {/* Cover image */}
                <div className="h-40 md:h-56 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 relative">
                    {creator.cover_path && (
                        <img
                            src={`/storage/${creator.cover_path}`}
                            alt="Cover"
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                {/* Avatar + info row */}
                <div className="px-6 pb-6 relative">
                    <div className="flex items-end justify-between -mt-12 md:-mt-14 mb-4">
                        <div className="avatar">
                            <div className="w-24 md:w-28 rounded-full ring-4 ring-base-200 overflow-hidden bg-primary flex items-center justify-center">
                                {creator.avatar_path ? (
                                    <img src={`/storage/${creator.avatar_path}`} alt={creator.name} />
                                ) : (
                                    <div className="bg-primary text-primary-content text-4xl font-bold flex items-center justify-center w-full h-full">
                                        {creator.name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Edit profile button — only shown to the owner */}
                        {isOwner && (
                            <button
                                onClick={() => setShowEditModal(true)}
                                className="btn btn-sm btn-outline border-base-content/20 hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-200 gap-2"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                                Edit profile
                            </button>
                        )}
                    </div>

                    <h1 className="text-2xl font-bold">{creator.name}</h1>
                    <p className="text-base-content/60 text-sm mt-0.5">@{creator.username}</p>

                    {creator.bio && (
                        <p className="mt-3 text-base-content/80 text-sm max-w-xl leading-relaxed">
                            {creator.bio}
                        </p>
                    )}

                    <div className="flex flex-wrap gap-2 mt-4">
                        <div className="badge badge-success gap-2 p-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            Available for new projects
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs & Content */}
            <div role="tablist" className="tabs tabs-bordered w-full mb-8">
                <input type="radio" name="profile_tabs" role="tab" className="tab font-semibold text-lg" aria-label="Commissions" defaultChecked />
                <div role="tabpanel" className="tab-content pt-8">
                    {creator.services && creator.services.length > 0 ? (
                        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4">
                            {creator.services.map((service) => (
                                <div
                                    key={service.id}
                                    className="group break-inside-avoid mb-4 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative bg-base-200"
                                    onClick={() => setSelectedProduct({ ...service, creator })}
                                >
                                    {service.thumbnail_path ? (
                                        <img
                                            src={`/storage/${service.thumbnail_path}`}
                                            alt={service.title}
                                            className="w-full h-full object-cover block group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-base-content/30 text-sm">
                                            No image
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                                            <h3 className="font-bold text-white text-sm leading-tight mb-1">{service.title}</h3>
                                            <p className="text-primary font-semibold text-xs mb-2">from ${service.price}</p>
                                            {service.tags && service.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-1">
                                                    {service.tags.slice(0, 3).map((tag: any) => (
                                                        <span key={tag.id} className="badge badge-xs badge-outline text-white border-white/40 text-[10px]">
                                                            {tag.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {service.commission_status === 'open' && (
                                        <div className="absolute top-2 right-2 badge badge-success badge-sm font-semibold shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            Open
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-16 text-center text-base-content/50 bg-base-200 rounded-2xl">
                            <p className="text-lg font-medium">No active commissions right now.</p>
                            <p className="text-sm mt-1">Check back later!</p>
                        </div>
                    )}
                </div>

                <input type="radio" name="profile_tabs" role="tab" className="tab font-semibold text-lg" aria-label="Portfolio" />
                <div role="tabpanel" className="tab-content pt-8">
                    {creator.portfolios && creator.portfolios.length > 0 ? (
                        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4">
                            {creator.portfolios.map((portfolio) => (
                                <div
                                    key={portfolio.id}
                                    className="group break-inside-avoid mb-4 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative bg-base-200"
                                >
                                    {portfolio.image_path ? (
                                        <img
                                            src={`/storage/${portfolio.image_path}`}
                                            alt={portfolio.title}
                                            className="w-full h-auto object-cover block group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full aspect-square flex items-center justify-center text-base-content/30 text-sm">
                                            No image
                                        </div>
                                    )}

                                    {portfolio.title && (
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                                                <h3 className="font-bold text-white text-sm leading-tight">{portfolio.title}</h3>
                                                {portfolio.description && (
                                                    <p className="text-white/70 text-xs mt-1 line-clamp-2">{portfolio.description}</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-16 text-center text-base-content/50 bg-base-200 rounded-2xl">
                            <p className="text-lg font-medium">No portfolios uploaded yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
