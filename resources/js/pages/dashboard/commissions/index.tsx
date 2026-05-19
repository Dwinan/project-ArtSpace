import { Head, Link } from '@inertiajs/react';
import { index as dashboardCommissionsIndex } from '@/routes/dashboard/commissions';

export default function CommissionsIndex({ orders }: { orders: any[] }) {
    return (
        <>
            <Head title="Commissions" />
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Commissions</h1>
                    <p className="text-base-content/70">Manage your incoming orders</p>
                </div>

                <div className="overflow-x-auto border border-base-200 rounded-xl">
                    <table className="table">
                        <thead className="bg-base-200 text-base-content">
                            <tr>
                                <th>Order ID</th>
                                <th>Service</th>
                                <th>Customer</th>
                                <th>Price</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.service?.title}</td>
                                    <td>{order.customer?.name}</td>
                                    <td>${order.total_price}</td>
                                    <td>
                                        <Link href={`/dashboard/commissions/${order.id}`} className="btn btn-sm btn-ghost capitalize">
                                            <div className="badge badge-primary whitespace-nowrap min-w-fit p-2">{order.status}</div>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="text-center py-8 text-base-content/50">
                                        No commissions yet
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

CommissionsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Commissions', href: dashboardCommissionsIndex() },
    ],
};
