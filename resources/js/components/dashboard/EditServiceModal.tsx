import React from 'react';
import { useForm } from '@inertiajs/react';
import { update as dashboardServicesUpdate } from '@/routes/dashboard/services';

export default function EditServiceModal({ service, categories, tags, onClose }: { service: any, categories: any[], tags: any[], onClose: () => void }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: service.title || '',
        category_id: service.category_id || '',
        description: service.description || '',
        price: service.price || '',
        status: service.status || 'active',
        commission_status: service.commission_status || 'open',
        thumbnail: null as File | null,
        tags: service.tags?.map((t: any) => t.id) || [] as number[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(dashboardServicesUpdate({ service: service.id }), {
            onSuccess: () => onClose(),
        });
    };

    const handleTagChange = (tagId: number) => {
        if (data.tags.includes(tagId)) {
            setData('tags', data.tags.filter((id: number) => id !== tagId));
        } else {
            setData('tags', [...data.tags, tagId]);
        }
    };

    return (
        <dialog className="modal modal-open bg-black/50 backdrop-blur-sm">
            <div className="modal-box w-full max-w-3xl mx-2 sm:mx-auto bg-base-100 p-0 overflow-hidden">
                <div className="bg-base-200 px-4 sm:px-6 py-4 border-b border-base-300 flex justify-between items-center">
                    <h3 className="font-bold text-base sm:text-lg tracking-tight">Edit Service</h3>
                    <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">✕</button>
                </div>

                <form onSubmit={submit} className="p-4 sm:p-6 gap-4 flex flex-col max-h-[80vh] overflow-y-auto">
                    {/* Title */}
                    <div className="form-control w-full">
                        <label className="label pb-2"><span className="label-text font-semibold">Service Title</span></label>
                        <input 
                            type="text" 
                            className={`input input-bordered bg-base-200 w-full ${errors.title ? 'input-error' : ''}`}
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                        />
                        {errors.title && <span className="text-error text-sm mt-1">{errors.title}</span>}
                    </div>

                    {/* Category & Price */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Category</span></label>
                            <select 
                                className={`select select-bordered bg-base-200 w-full ${errors.category_id ? 'select-error' : ''}`}
                                value={data.category_id}
                                onChange={e => setData('category_id', e.target.value)}
                            >
                                <option value="" disabled>Select a category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            {errors.category_id && <span className="text-error text-sm mt-1">{errors.category_id}</span>}
                        </div>
                        
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Base Price ($)</span></label>
                            <input 
                                type="number" 
                                step="0.01"
                                className={`input input-bordered bg-base-200 w-full ${errors.price ? 'input-error' : ''}`}
                                value={data.price}
                                onChange={e => setData('price', e.target.value)}
                            />
                            {errors.price && <span className="text-error text-sm mt-1">{errors.price}</span>}
                        </div>
                    </div>

                    {/* Status fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Visibility Status</span></label>
                            <select 
                                className="select select-bordered bg-base-200 w-full"
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                            >
                                <option value="active">Active (Public)</option>
                                <option value="inactive">Inactive (Hidden)</option>
                            </select>
                        </div>
                        
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Commission Status</span></label>
                            <select 
                                className="select select-bordered bg-base-200 w-full"
                                value={data.commission_status}
                                onChange={e => setData('commission_status', e.target.value)}
                            >
                                <option value="open">Open (Accepting Orders)</option>
                                <option value="closed">Closed</option>
                            </select>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="form-control w-full">
                        <label className="label pb-2"><span className="label-text font-semibold">Description</span></label>
                        <textarea 
                            className={`textarea textarea-bordered bg-base-200 h-32 w-full ${errors.description ? 'textarea-error' : ''}`}
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                        />
                        {errors.description && <span className="text-error text-sm mt-1">{errors.description}</span>}
                    </div>

                    {/* Thumbnail */}
                    <div className="form-control w-full">
                        <label className="label pb-2">
                            <span className="label-text font-semibold">Update Thumbnail Image</span>
                            {service.thumbnail_path && <span className="label-text-alt text-base-content/60">Leave empty to keep current</span>}
                        </label>
                        {service.thumbnail_path && (
                            <div className="mb-2 w-32 rounded overflow-hidden">
                                <img src={`/storage/${service.thumbnail_path}`} />
                            </div>
                        )}
                        <input 
                            type="file" 
                            className="file-input file-input-bordered bg-base-200 w-full" 
                            accept="image/*"
                            onChange={e => setData('thumbnail', e.target.files ? e.target.files[0] : null)}
                        />
                        {errors.thumbnail && <span className="text-error text-sm mt-1">{errors.thumbnail}</span>}
                    </div>

                    {/* Tags */}
                    <div className="form-control w-full">
                        <label className="label pb-2"><span className="label-text font-semibold">Tags</span></label>
                        <div className="flex flex-wrap gap-2">
                            {tags.map(tag => (
                                <label key={tag.id} className="cursor-pointer label p-0 gap-2 bg-base-200 px-3 py-1 rounded-full border border-base-300 hover:bg-base-300 transition-colors">
                                    <input 
                                        type="checkbox" 
                                        className="checkbox checkbox-xs" 
                                        checked={data.tags.includes(tag.id)}
                                        onChange={() => handleTagChange(tag.id)}
                                    />
                                    <span className="label-text text-sm font-medium">{tag.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-base-300">
                        <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={processing}>
                            {processing ? <span className="loading loading-spinner"></span> : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
            <form method="dialog" className="modal-backdrop" onClick={onClose}>
                <button>close</button>
            </form>
        </dialog>
    );
}
