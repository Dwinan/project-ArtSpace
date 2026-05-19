import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { update as dashboardPortfolioUpdate } from '@/routes/dashboard/portfolio';

export default function EditPortfolioModal({ portfolio, tags, onClose }: { portfolio: any, tags: any[], onClose: () => void }) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        _method: 'PUT',
        title: portfolio.title || '',
        description: portfolio.description || '',
        status: portfolio.status || 'draft',
        image: null as File | null,
        tags: portfolio.tags?.map((t: any) => t.id) || [] as number[],
    });

    // We don't need a useEffect to reset data because we will conditionally render the modal 
    // when a portfolio is selected, so it will always mount with fresh data.

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(dashboardPortfolioUpdate({ portfolio: portfolio.id }), {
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
                    <h3 className="font-bold text-base sm:text-lg tracking-tight">Edit Portfolio Item</h3>
                    <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">✕</button>
                </div>
                
                <form onSubmit={submit} className="p-4 sm:p-6 gap-4 flex flex-col max-h-[80vh] overflow-y-auto">
                    {/* Title */}
                    <div className="form-control w-full">
                        <label className="label pb-2"><span className="label-text font-semibold">Artwork Title</span></label>
                        <input 
                            type="text" 
                            className={`input input-bordered bg-base-200 w-full ${errors.title ? 'input-error' : ''}`}
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                        />
                        {errors.title && <span className="text-error text-sm mt-1">{errors.title}</span>}
                    </div>

                    {/* Status */}
                    <div className="form-control w-full">
                        <label className="label pb-2"><span className="label-text font-semibold">Visibility Status</span></label>
                        <select 
                            className="select select-bordered bg-base-200 w-full"
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                        >
                            <option value="published">Published (Visible to public)</option>
                            <option value="draft">Draft (Hidden)</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="form-control w-full">
                        <label className="label pb-2"><span className="label-text font-semibold">Description</span></label>
                        <textarea 
                            className={`textarea textarea-bordered bg-base-200 h-24 w-full ${errors.description ? 'textarea-error' : ''}`}
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                        />
                        {errors.description && <span className="text-error text-sm mt-1">{errors.description}</span>}
                    </div>

                    {/* Image */}
                    <div className="form-control w-full">
                        <label className="label pb-2">
                            <span className="label-text font-semibold">Update Artwork Image</span>
                            {portfolio.image_path && <span className="label-text-alt text-base-content/60">Leave empty to keep current</span>}
                        </label>
                        {portfolio.image_path && (
                            <div className="mb-2 w-32 rounded overflow-hidden">
                                <img src={`/storage/${portfolio.image_path}`} />
                            </div>
                        )}
                        <input 
                            type="file" 
                            className="file-input file-input-bordered bg-base-200 w-full" 
                            accept="image/*"
                            onChange={e => setData('image', e.target.files ? e.target.files[0] : null)}
                        />
                        {errors.image && <span className="text-error text-sm mt-1">{errors.image}</span>}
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
