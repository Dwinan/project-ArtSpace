import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { Paintbrush, LayoutGrid, Inbox } from 'lucide-react';

export default function Dashboard({ stats, recentCommissions }: { stats: any, recentCommissions: any[] }) {
    return (
        <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 rounded-xl p-3 md:p-8">
            <Head title="Dashboard" />
            
            <div className="mb-1 md:mb-2">
                <h2 className="text-xl md:text-3xl font-bold">Welcome back, Creator!</h2>
                <p className="text-sm text-base-content/70">Here is an overview of your ArtSpace.</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6">
                {/* Portfolios */}
                <div className="bg-base-100 rounded-xl border border-base-300 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-5 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-base-content/60 font-medium">Portfolios</p>
                        <p className="text-4xl font-bold mt-1">{stats?.portfoliosCount || 0}</p>
                        <p className="text-xs text-base-content/50 mt-1">Your uploaded works</p>
                    </div>
                    <div className="rounded-xl bg-primary/10 p-3 shrink-0">
                        <Paintbrush className="w-7 h-7 text-primary" />
                    </div>
                </div>

                {/* Active Services */}
                <div className="bg-base-100 rounded-xl border border-base-300 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-5 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-base-content/60 font-medium">Active Services</p>
                        <p className="text-4xl font-bold mt-1">{stats?.activeServicesCount || 0}</p>
                        <p className="text-xs text-base-content/50 mt-1">Open for commissions</p>
                    </div>
                    <div className="rounded-xl bg-secondary/10 p-3 shrink-0">
                        <LayoutGrid className="w-7 h-7 text-secondary" />
                    </div>
                </div>

                {/* New Orders */}
                <div className="bg-base-100 rounded-xl border border-base-300 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-5 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-base-content/60 font-medium">New Orders</p>
                        <p className="text-4xl font-bold mt-1">{stats?.newOrdersCount || 0}</p>
                        <p className="text-xs text-base-content/50 mt-1">Awaiting your response</p>
                    </div>
                    <div className="rounded-xl bg-accent/10 p-3 shrink-0">
                        <Inbox className="w-7 h-7 text-accent" />
                    </div>
                </div>
            </div>

            {/* Recent Activity Table */}
            <div className="card bg-base-100 shadow-xl border border-base-300 mt-4">
                <div className="card-body">
                    <h3 className="card-title mb-4">Recent Commissions</h3>
                    <div className="overflow-x-auto">
                        <table className="table table-zebra w-full">
                            <thead>
                                <tr>
                                    <th>Client</th>
                                    <th>Service</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentCommissions && recentCommissions.length > 0 ? (
                                    recentCommissions.map((order) => (
                                        <tr key={order.id} className="hover">
                                            <td>{order.customer?.name}</td>
                                            <td>{order.service?.title}</td>
                                            <td>{new Date(order.created_at).toLocaleDateString()}</td>
                                            <td>
                                                <div className={`badge text-xs capitalize p-2 ${order.status === 'completed' ? 'badge-success' : order.status === 'pending' ? 'badge-warning' : 'badge-info'}`}>
                                                    {order.status}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="text-center py-4 text-base-content/50">
                                            No recent commissions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
