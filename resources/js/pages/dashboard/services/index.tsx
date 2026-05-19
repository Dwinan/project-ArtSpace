import { Head, Link } from '@inertiajs/react';
import { index as dashboardServicesIndex, create as dashboardServicesCreate } from '@/routes/dashboard/services';
import { useState } from 'react';
import EditServiceModal from '@/components/dashboard/EditServiceModal';



export default function ServicesIndex({ services, categories, tags }: { services: any[], categories: any[], tags: any[] }) {
    const [editingService, setEditingService] = useState<any | null>(null);

    return (
        <>
            <Head title="Services" />
            
            {editingService && (
                <EditServiceModal 
                    service={editingService} 
                    categories={categories}
                    tags={tags} 
                    onClose={() => setEditingService(null)} 
                />
            )}
            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 rounded-xl p-3 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl md:text-2xl font-bold tracking-tight">Services</h1>
                    <Link href={dashboardServicesCreate()} className="btn btn-primary btn-sm">
                        + New
                    </Link>
                </div>

                <div className="flex flex-col gap-4">
                    {services.map((service) => (
                        <div onClick={() => setEditingService(service)} key={service.id} className="group relative rounded-xl bg-base-100 shadow-sm border border-base-200 cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-300 block overflow-hidden">
                            <div className="flex flex-row items-center gap-3 p-3 md:p-4 z-10 relative">
                                <div className="w-20 h-14 sm:w-28 sm:h-20 md:w-32 md:h-auto md:aspect-video bg-base-200 rounded-lg overflow-hidden shrink-0">
                                    {service.thumbnail_path && (
                                        <img src={`/storage/${service.thumbnail_path}`} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-sm sm:text-base md:text-lg group-hover:text-primary transition-colors truncate">{service.title}</h3>
                                    <p className="text-xs sm:text-sm text-base-content/70">From ${service.price}</p>
                                </div>
                                <div className="flex items-center gap-4 shrink-0">
                                    <div className="badge badge-success badge-outline badge-sm md:badge-md">{service.commission_status}</div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {services.length === 0 && (
                        <div className="py-12 text-center border-2 border-dashed border-base-300 rounded-xl">
                            <h3 className="text-lg font-medium text-base-content/50">No services created yet</h3>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

ServicesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Services', href: dashboardServicesIndex() },
    ],
};
