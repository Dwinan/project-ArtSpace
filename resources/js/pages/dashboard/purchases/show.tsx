import { Head, Link } from '@inertiajs/react';
import { Download } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';

export default function PurchaseShow({ order }: { order: any }) {
    const statusColors: Record<string, string> = {
        pending: 'badge-warning',
        accepted: 'badge-info',
        in_progress: 'badge-primary',
        completed: 'badge-success',
        rejected: 'badge-error',
    };

    return (
        <>
            <Head title={`My Purchase #${order.id}`} />
            
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Order #{order.id}</h1>
                        <p className="text-base-content/70 mt-1">
                            Service: <span className="font-semibold text-base-content">{order.service?.title}</span>
                        </p>
                    </div>
                    <div className={`badge ${statusColors[order.status] || 'badge-ghost'} p-4 whitespace-nowrap min-w-fit uppercase font-bold tracking-wider shadow-sm`}>
                        {order.status}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
                    {/* Left Column - Details */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {order.status === 'completed' && order.completed_file_path && (
                            <div className="card bg-success/10 shadow-lg border border-success/20">
                                <div className="card-body">
                                    <h2 className="card-title text-success flex items-center gap-2">
                                        🎉 Order Completed!
                                    </h2>
                                    {order.delivery_message && (
                                        <div className="bg-base-100 p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap my-2 border border-base-200">
                                            <p className="text-xs text-base-content/50 uppercase tracking-wider font-semibold mb-1">Message from creator:</p>
                                            {order.delivery_message}
                                        </div>
                                    )}
                                    <div className="card-actions justify-end mt-2">
                                        <a href={`/dashboard/purchases/${order.id}/download`} className="btn btn-success text-success-content gap-2 w-full sm:w-auto">
                                            <Download className="w-4 h-4" />
                                            Download Final Work
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="card bg-base-100 shadow-xl border border-base-300">
                            <div className="card-body">
                                <h2 className="card-title text-xl mb-4">Order Details</h2>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                    <div>
                                        <p className="text-xs text-base-content/50 uppercase tracking-wider font-semibold">Creator</p>
                                        <Link 
                                            href={`/${order.service?.creator?.username}`}
                                            className="flex items-center gap-2 mt-1 hover:text-primary transition-colors group"
                                        >
                                            {order.service?.creator?.avatar_path ? (
                                                <div className="avatar">
                                                    <div className="w-10 h-10 rounded-full ring ring-base-300 ring-offset-base-100 group-hover:ring-primary transition-all">
                                                        <img src={`/storage/${order.service.creator.avatar_path}`} alt="Avatar" className="object-cover" />
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="avatar placeholder">
                                                    <div className="bg-primary text-primary-content rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        <span className="text-sm font-bold leading-none">{order.service?.creator?.name?.charAt(0)?.toUpperCase()}</span>
                                                    </div>
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-medium text-lg leading-none">{order.service?.creator?.name}</p>
                                                <p className="text-xs text-base-content/70">@{order.service?.creator?.username}</p>
                                            </div>
                                        </Link>
                                    </div>
                                    <div>
                                        <p className="text-xs text-base-content/50 uppercase tracking-wider font-semibold">Price & Payment</p>
                                        <p className="font-medium text-lg text-primary">${order.total_price}</p>
                                        <p className="text-sm text-base-content/70 capitalize">{order.payment_method || 'N/A'}</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs text-base-content/50 uppercase tracking-wider font-semibold mb-2">My Project Notes</p>
                                    <div className="bg-base-200 p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap border border-base-300 opacity-80">
                                        {order.notes || <span className="italic">No additional notes provided.</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Status Tracking */}
                    <div className="flex flex-col gap-6">
                        <div className="card bg-base-100 shadow-xl border border-base-300">
                            <div className="card-body">
                                <h2 className="card-title text-xl mb-6">Progress Tracking</h2>
                                
                                <ul className="steps steps-vertical">
                                    <li className={`step ${['pending', 'accepted', 'in_progress', 'completed', 'rejected'].includes(order.status) ? 'step-primary' : ''}`}>
                                        <div className="text-left ml-2">
                                            <p className="font-semibold text-sm">Request Sent</p>
                                            <p className="text-xs text-base-content/50">You placed the order</p>
                                        </div>
                                    </li>
                                    
                                    {order.status === 'rejected' ? (
                                        <li className="step step-error">
                                            <div className="text-left ml-2">
                                                <p className="font-semibold text-sm text-error">Request Rejected</p>
                                                <p className="text-xs text-base-content/50">The creator declined this request</p>
                                            </div>
                                        </li>
                                    ) : (
                                        <>
                                            <li className={`step ${['accepted', 'in_progress', 'completed'].includes(order.status) ? 'step-primary' : ''}`}>
                                                <div className="text-left ml-2">
                                                    <p className="font-semibold text-sm">Request Accepted</p>
                                                    <p className="text-xs text-base-content/50">Creator agreed to the commission</p>
                                                </div>
                                            </li>
                                            <li className={`step ${['in_progress', 'completed'].includes(order.status) ? 'step-primary' : ''}`}>
                                                <div className="text-left ml-2">
                                                    <p className="font-semibold text-sm">In Progress</p>
                                                    <p className="text-xs text-base-content/50">Creator is working on your piece</p>
                                                </div>
                                            </li>
                                            <li className={`step ${['completed'].includes(order.status) ? 'step-primary' : ''}`}>
                                                <div className="text-left ml-2">
                                                    <p className={`font-semibold text-sm ${order.status === 'completed' ? 'text-success' : ''}`}>Completed</p>
                                                    <p className="text-xs text-base-content/50">Final artwork delivered!</p>
                                                </div>
                                            </li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

PurchaseShow.layout = (page: React.ReactNode) => (
    <AppLayout breadcrumbs={[
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'My Purchases', href: '/dashboard/purchases' },
        { title: 'Order Details', href: '#' },
    ]}>
        {page}
    </AppLayout>
);
