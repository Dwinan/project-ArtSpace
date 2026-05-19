import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function PurchasesIndex({ orders }: { orders: any[] }) {
    const statusColors: Record<string, string> = {
        pending: 'badge-warning',
        accepted: 'badge-info',
        in_progress: 'badge-primary',
        completed: 'badge-success',
        rejected: 'badge-error',
    };

    return (
        <>
            <Head title="My Purchases" />
            
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">My Purchases</h1>
                    <p className="text-base-content/70">Track the status of your requested commissions</p>
                </div>

                <div className="overflow-x-auto border border-base-200 rounded-xl bg-base-100 shadow-md">
                    <table className="table">
                        <thead className="bg-base-200 text-base-content">
                            <tr>
                                <th>Order ID</th>
                                <th>Creator</th>
                                <th>Service</th>
                                <th>Price</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id} className="hover">
                                    <td className="font-medium">#{order.id}</td>
                                    <td>
                                        <Link 
                                            href={`/${order.service?.creator?.username}`}
                                            className="flex items-center gap-2 hover:text-primary transition-colors group"
                                        >
                                            {order.service?.creator?.avatar_path ? (
                                                <div className="avatar">
                                                    <div className="w-8 h-8 rounded-full ring ring-base-300 ring-offset-base-100 group-hover:ring-primary transition-all">
                                                        <img src={`/storage/${order.service.creator.avatar_path}`} alt="Avatar" className="object-cover" />
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="avatar placeholder">
                                                    <div className="bg-primary text-primary-content rounded-full w-8 h-8 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        <span className="text-xs font-bold leading-none">{order.service?.creator?.name?.charAt(0)?.toUpperCase()}</span>
                                                    </div>
                                                </div>
                                            )}
                                            <span className="font-semibold">{order.service?.creator?.name}</span>
                                        </Link>
                                    </td>
                                    <td>{order.service?.title}</td>
                                    <td className="font-semibold text-primary">${order.total_price}</td>
                                    <td>
                                        <Link href={`/dashboard/purchases/${order.id}`} className="btn btn-sm">
                                            <div className={`badge ${statusColors[order.status] || 'badge-ghost'} p-2 whitespace-nowrap min-w-fit capitalize text-xs font-bold`}>
                                                {order.status}
                                            </div>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="text-center py-12 text-base-content/50">
                                        <div className="flex flex-col items-center gap-2">
                                            <p>You haven't purchased any commissions yet.</p>
                                            <Link href="/explore" className="btn btn-primary btn-sm mt-2">Explore Services</Link>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

PurchasesIndex.layout = (page: React.ReactNode) => (
    <AppLayout breadcrumbs={[
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'My Purchases', href: '/dashboard/purchases' },
    ]}>
        {page}
    </AppLayout>
);
