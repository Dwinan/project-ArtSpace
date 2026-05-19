import { Head, Link } from '@inertiajs/react';
import { index as dashboardPortfolioIndex, create as dashboardPortfolioCreate } from '@/routes/dashboard/portfolio';
import { useState } from 'react';
import EditPortfolioModal from '@/components/dashboard/EditPortfolioModal';



export default function PortfolioIndex({ portfolios, tags }: { portfolios: any[], tags: any[] }) {
    const [editingPortfolio, setEditingPortfolio] = useState<any | null>(null);

    return (
        <>
            <Head title="Portfolio" />
            
            {editingPortfolio && (
                <EditPortfolioModal 
                    portfolio={editingPortfolio} 
                    tags={tags} 
                    onClose={() => setEditingPortfolio(null)} 
                />
            )}
            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 rounded-xl p-3 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl md:text-2xl font-bold tracking-tight">Portfolio</h1>
                    <Link href={dashboardPortfolioCreate()} className="btn btn-primary btn-sm">
                        + New
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {portfolios.map((item) => (
                        <div onClick={() => setEditingPortfolio(item)} key={item.id} className="group card bg-base-100 shadow-sm border border-base-200 cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                            <figure className="aspect-[4/3] bg-base-200 overflow-hidden">
                                {item.image_path ? (
                                    <img src={`/storage/${item.image_path}`} alt={item.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="flex items-center justify-center w-full h-full text-base-content/30 group-hover:scale-105 transition-transform duration-500">No Image</div>
                                )}
                            </figure>
                            <div className="card-body p-4">
                                <h2 className="card-title text-lg">{item.title || 'Untitled'}</h2>
                                <div className="flex gap-2 mt-2">
                                    <span className="badge badge-sm badge-neutral">{item.status}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {portfolios.length === 0 && (
                        <div className="col-span-full py-12 text-center border-2 border-dashed border-base-300 rounded-xl">
                            <h3 className="text-lg font-medium text-base-content/50">No portfolio items yet</h3>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

PortfolioIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Portfolio', href: dashboardPortfolioIndex() },
    ],
};
