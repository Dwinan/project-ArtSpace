import React, { useEffect, useState } from 'react';
import { useForm, Link } from '@inertiajs/react';
import { show } from '@/routes/profile';
import { store } from '@/routes/orders';
import { Spinner } from '@/components/ui/spinner';

export interface Product {
    id: number;
    title: string;
    price: string | number;
    description: string | null;
    thumbnail_path: string | null;
    creator?: {
        name: string;
        username: string;
        avatar_path?: string | null;
    };
    category?: {
        name: string;
    };
    tags?: { id: number; name: string }[];
    rating?: number;
    commission_status?: string;
}

interface ProductModalProps {
    product: Product | null;
    onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
    const [isOrdering, setIsOrdering] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        notes: '',
        payment_method: 'paypal',
    });

    // Close on Escape key
    useEffect(() => {
        if (!product) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [product, onClose]);

    // Reset ordering state when product changes
    useEffect(() => {
        setIsOrdering(false);
        reset();
    }, [product]);

    if (!product) return null;

    const stars = product.rating ?? 5;

    const submitOrder = (e: React.FormEvent) => {
        e.preventDefault();
        post(store({ service: product.id }).url, {
            onSuccess: () => {
                onClose();
            },
        });
    };

    return (
        <div className="modal modal-open" role="dialog" aria-modal="true">
            <div
                className="modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="modal-box relative max-w-4xl p-0 overflow-hidden rounded-2xl shadow-2xl">
                <button
                    className="btn btn-sm btn-circle btn-ghost absolute top-3 right-3 z-10 text-white bg-black/40 hover:bg-black/70 border-none"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ✕
                </button>

                <div className="flex flex-col md:flex-row">
                    {/* ── Left: Image ── */}
                    <figure className="md:w-1/2 bg-base-300 flex items-center justify-center min-h-[200px] md:min-h-[300px]">
                        {product.thumbnail_path ? (
                            <img
                                src={`/storage/${product.thumbnail_path}`}
                                alt={product.title}
                                className="w-full h-full object-cover max-h-[45vh] md:max-h-[80vh]"
                            />
                        ) : (
                            <div className="text-base-content/50">No Image</div>
                        )}
                    </figure>

                    {/* ── Right: Details ── */}
                    <div className="md:w-1/2 p-6 flex flex-col gap-4 overflow-y-auto max-h-[80vh]">
                        {/* Artist */}
                        {product.creator && (
                            <Link 
                                href={show({ user: product.creator.username }).url}
                                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                            >
                                {product.creator.avatar_path ? (
                                    <div className="avatar">
                                        <div className="w-10 h-10 rounded-full">
                                            <img src={`/storage/${product.creator.avatar_path}`} alt="Avatar" className="object-cover" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="avatar placeholder">
                                        <div className="bg-primary text-primary-content rounded-full w-10 h-10 flex items-center justify-center">
                                            <span className="text-xl font-bold leading-none">
                                                {product.creator.name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                )}
                                <div>
                                    <p className="font-semibold text-sm leading-none">{product.creator.name}</p>
                                    <p className="text-xs text-base-content/50 mt-0.5">@{product.creator.username}</p>
                                </div>
                            </Link>
                        )}

                        {/* Title */}
                        <h2 className="text-2xl font-bold">{product.title}</h2>

                        {/* Star Rating */}
                        <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <svg
                                    key={i}
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill={i < stars ? 'currentColor' : 'none'}
                                    stroke="currentColor"
                                    strokeWidth={i < stars ? 0 : 1.5}
                                    className={`w-5 h-5 ${i < stars ? 'text-warning' : 'text-base-content/30'}`}
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                            <span className="text-xs text-base-content/50 ml-1">({stars}.0)</span>
                        </div>

                        {/* Description */}
                        {product.description ? (
                            <p className="text-sm text-base-content/70 leading-relaxed whitespace-pre-line">
                                {product.description}
                            </p>
                        ) : (
                            <p className="text-sm text-base-content/70 leading-relaxed">
                                Original artwork by <span className="font-semibold text-base-content">{product.creator?.name}</span>.
                                Commission open — get a custom piece made just for you!
                            </p>
                        )}

                        {/* Tags */}
                        {product.tags && product.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {product.tags.map((tag) => (
                                    <span key={tag.id} className="badge badge-outline badge-sm">{tag.name}</span>
                                ))}
                            </div>
                        )}

                        <div className="divider my-1" />

                        {/* Order Form or Details */}
                        {!isOrdering ? (
                            <>
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-xs text-base-content/50 uppercase tracking-widest">Starting from</p>
                                        <p className="text-3xl font-black text-primary">${product.price}</p>
                                    </div>
                                    <button 
                                        className="btn btn-primary btn-sm px-6 rounded-xl"
                                        onClick={() => setIsOrdering(true)}
                                        disabled={product.commission_status !== 'open'}
                                    >
                                        {product.commission_status === 'open' ? 'Commission Now' : 'Commissions Closed'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-base-content/50 mt-auto pt-2">
                                    <button className="btn btn-ghost btn-xs gap-1 hover:text-error">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                        </svg>
                                        Save
                                    </button>
                                </div>
                            </>
                        ) : (
                            <form onSubmit={submitOrder} className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-2">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Project Notes / Requirements</span>
                                    </label>
                                    <textarea
                                        className={`textarea textarea-bordered h-24 bg-base-200 ${errors.notes ? 'textarea-error' : ''}`}
                                        placeholder="Describe what you want the creator to draw..."
                                        value={data.notes}
                                        onChange={e => setData('notes', e.target.value)}
                                        required
                                    ></textarea>
                                    {errors.notes && <span className="text-error text-xs mt-1">{errors.notes}</span>}
                                </div>
                                
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">Payment Method</span>
                                    </label>
                                    <select
                                        className={`select select-bordered bg-base-200 ${errors.payment_method ? 'select-error' : ''}`}
                                        value={data.payment_method}
                                        onChange={e => setData('payment_method', e.target.value)}
                                        required
                                    >
                                        <option value="paypal">PayPal</option>
                                        <option value="stripe">Credit Card (Stripe)</option>
                                        <option value="bank_transfer">Bank Transfer</option>
                                    </select>
                                    {errors.payment_method && <span className="text-error text-xs mt-1">{errors.payment_method}</span>}
                                </div>
                                
                                <div className="flex gap-2">
                                    <button 
                                        type="button" 
                                        className="btn btn-ghost flex-1"
                                        onClick={() => setIsOrdering(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary flex-1"
                                        disabled={processing}
                                    >
                                        {processing && <Spinner />}
                                        Submit Request (${product.price})
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
