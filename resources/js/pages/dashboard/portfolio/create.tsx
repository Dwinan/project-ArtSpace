import { Head, Link, useForm } from '@inertiajs/react';
import { index as dashboardPortfolioIndex, store as dashboardPortfolioStore } from '@/routes/dashboard/portfolio';

export default function PortfolioCreate({ tags }: { tags: any[] }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        status: 'draft',
        image: null as File | null,
        tags: [] as number[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(dashboardPortfolioStore());
    };

    const handleTagChange = (tagId: number) => {
        if (data.tags.includes(tagId)) {
            setData('tags', data.tags.filter(id => id !== tagId));
        } else {
            setData('tags', [...data.tags, tagId]);
        }
    };

    return (
        <>
            <Head title="Add to Portfolio" />
            <div className="max-w-3xl mx-auto p-4 md:p-8">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold tracking-tight">Add Portfolio Item</h1>
                    <p className="text-base-content/70">Showcase a piece of artwork you've created.</p>
                </div>

                <div className="card bg-base-100 shadow-xl border border-base-200">
                    <form onSubmit={submit} className="card-body gap-4">
                        
                        {/* Title */}
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Artwork Title</span></label>
                            <input 
                                type="text" 
                                className={`input input-bordered bg-base-200 w-full ${errors.title ? 'input-error' : ''}`}
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                placeholder="e.g. Cyberpunk Cityscape"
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
                            <label className="label pb-2"><span className="label-text font-semibold">Description (Optional)</span></label>
                            <textarea 
                                className={`textarea textarea-bordered bg-base-200 h-24 w-full ${errors.description ? 'textarea-error' : ''}`}
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                placeholder="Tell the story behind this piece..."
                            />
                            {errors.description && <span className="text-error text-sm mt-1">{errors.description}</span>}
                        </div>

                        {/* Image */}
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Artwork Image</span></label>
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
                        <div className="card-actions justify-end mt-6">
                            <Link href={dashboardPortfolioIndex()} className="btn btn-ghost">Cancel</Link>
                            <button type="submit" className="btn btn-primary" disabled={processing}>
                                {processing ? <span className="loading loading-spinner"></span> : 'Add to Portfolio'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

PortfolioCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Portfolio', href: dashboardPortfolioIndex() },
        { title: 'New', href: '#' },
    ],
};
