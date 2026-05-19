import { Head, Link, useForm } from '@inertiajs/react';
import { index as dashboardServicesIndex, store as dashboardServicesStore } from '@/routes/dashboard/services';

export default function ServicesCreate({ categories, tags }: { categories: any[], tags: any[] }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        category_id: '',
        description: '',
        price: '',
        status: 'active',
        commission_status: 'open',
        thumbnail: null as File | null,
        tags: [] as number[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(dashboardServicesStore());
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
            <Head title="Create Service" />
            <div className="max-w-3xl mx-auto p-3 md:p-8">
                <div className="mb-4 md:mb-6">
                    <h1 className="text-xl md:text-2xl font-bold tracking-tight">Create New Service</h1>
                    <p className="text-sm text-base-content/70">Fill out the details for your new commission service.</p>
                </div>

                <div className="card bg-base-100 shadow-xl border border-base-200">
                    <form onSubmit={submit} className="card-body gap-4">
                        
                        {/* Title */}
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Service Title</span></label>
                            <input 
                                type="text" 
                                className={`input input-bordered bg-base-200 w-full ${errors.title ? 'input-error' : ''}`}
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                placeholder="e.g. Anime Style Full Body Illustration"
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
                                    placeholder="0.00"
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
                                placeholder="Describe what you will draw, your terms of service, and what the client gets..."
                            />
                            {errors.description && <span className="text-error text-sm mt-1">{errors.description}</span>}
                        </div>

                        {/* Thumbnail */}
                        <div className="form-control w-full">
                            <label className="label pb-2"><span className="label-text font-semibold">Thumbnail Image</span></label>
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
                        <div className="card-actions justify-end mt-6">
                            <Link href={dashboardServicesIndex()} className="btn btn-ghost">Cancel</Link>
                            <button type="submit" className="btn btn-primary" disabled={processing}>
                                {processing ? <span className="loading loading-spinner"></span> : 'Create Service'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

ServicesCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Services', href: dashboardServicesIndex() },
        { title: 'Create', href: '#' },
    ],
};
