import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';

export default function CommissionShow({ order }: { order: any }) {
    const { data, setData, post, processing, errors } = useForm({
        status: order.status,
        completed_file: null as File | null,
        delivery_message: '',
    });

    const handleStatusUpdate: FormEventHandler = (e) => {
        e.preventDefault();
        post(`/dashboard/commissions/${order.id}`);
    };

    const statusColors: Record<string, string> = {
        pending: 'badge-warning',
        accepted: 'badge-info',
        in_progress: 'badge-primary',
        completed: 'badge-success',
        rejected: 'badge-error',
    };

    return (
        <>
            <Head title={`Order #${order.id}`} />
            
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Order #{order.id}</h1>
                        <p className="text-base-content/70 mt-1">
                            Service: <span className="font-semibold text-base-content">{order.service?.title}</span>
                        </p>
                    </div>
                    <div className={`badge ${statusColors[order.status] || 'badge-ghost'} p-4 whitespace-nowrap min-w-fit uppercase font-bold tracking-wider`}>
                        {order.status}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
                    {/* Left Column - Details */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <div className="card bg-base-100 shadow-xl border border-base-300">
                            <div className="card-body">
                                <h2 className="card-title text-xl mb-4">Customer Request</h2>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                    <div>
                                        <p className="text-xs text-base-content/50 uppercase tracking-wider font-semibold">Customer</p>
                                        <p className="font-medium text-lg">{order.customer?.name}</p>
                                        <p className="text-sm text-base-content/70">@{order.customer?.username}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-base-content/50 uppercase tracking-wider font-semibold">Price & Payment</p>
                                        <p className="font-medium text-lg text-primary">${order.total_price}</p>
                                        <p className="text-sm text-base-content/70 capitalize">{order.payment_method || 'N/A'}</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs text-base-content/50 uppercase tracking-wider font-semibold mb-2">Project Notes</p>
                                    <div className="bg-base-200 p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap border border-base-300">
                                        {order.notes || <span className="italic text-base-content/40">No additional notes provided.</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Status Management */}
                    <div className="flex flex-col gap-6">
                        <div className="card bg-base-100 shadow-xl border border-base-300">
                            <div className="card-body">
                                <h2 className="card-title text-xl mb-4">Manage Order</h2>
                                
                                <form onSubmit={handleStatusUpdate} className="flex flex-col gap-4">
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-semibold">Update Status</span>
                                        </label>
                                        <select 
                                            className="select select-bordered w-full"
                                            value={data.status}
                                            onChange={e => setData('status', e.target.value)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="accepted">Accepted</option>
                                            <option value="in_progress">In Progress</option>
                                            <option value="completed">Completed</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </div>

                                    {data.status === 'completed' && (
                                        <div className="animate-in fade-in slide-in-from-top-2 flex flex-col gap-4 mt-2 p-4 bg-success/10 rounded-xl border border-success/20">

                                            <div className="form-control">
                                                <label className="label">
                                                    <span className="label-text font-semibold text-success">Upload Final File</span>
                                                </label>
                                                <input 
                                                    type="file" 
                                                    className="file-input file-input-bordered file-input-success w-full" 
                                                    onChange={e => setData('completed_file', e.target.files ? e.target.files[0] : null)}
                                                    required={!order.completed_file_path}
                                                />
                                                <label className="label">
                                                    <span className="label-text-alt text-success/70">Max 20MB (.zip, .pdf, .jpg, .png)</span>
                                                </label>
                                                {errors.completed_file && <span className="text-error text-xs mt-1">{errors.completed_file}</span>}
                                            </div>

                                            <div className="form-control">
                                                <label className="label">
                                                    <span className="label-text font-semibold text-success">Delivery Message (Optional)</span>
                                                </label>
                                                <textarea 
                                                    className="textarea textarea-bordered textarea-success h-24" 
                                                    placeholder="Thank you for ordering!"
                                                    value={data.delivery_message}
                                                    onChange={e => setData('delivery_message', e.target.value)}
                                                ></textarea>
                                            </div>
                                        </div>
                                    )}

                                    <button 
                                        type="submit" 
                                        className="btn btn-primary mt-4"
                                        disabled={processing}
                                    >
                                        {processing && <Spinner />}
                                        Save Changes
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

CommissionShow.layout = (page: React.ReactNode) => (
    <AppLayout breadcrumbs={[
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Commissions', href: '/dashboard/commissions' },
        { title: 'Order Details', href: '#' },
    ]}>
        {page}
    </AppLayout>
);
