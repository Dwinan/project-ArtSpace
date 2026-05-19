import React, { useState } from 'react';
import MainLayout from '@/layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';
import ProductModal, { Product } from '@/components/product-modal';

/**
 * DaisyUI's hover-3d effect requires exactly 8 empty sibling divs
 * after the content inside the .hover-3d wrapper.
 */

export default function Explore({ services, categories, filters }: { services: any[], categories: any[], filters: any }) {
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);

    const activeCategory: string = filters?.category ?? '';

    const getCategoryHref = (slug: string): string => {
        // Toggle: clicking the already-active category deselects it (show all)
        return activeCategory === slug ? '/explore' : `/explore?category=${slug}`;
    };

    return (
        <MainLayout>
            <Head title="Explore Art" />

            {/* Product Detail Modal */}
            <ProductModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />

            {/* Header Section */}
            <div className="mb-5 md:mb-8 text-center md:text-left">
                <h1 className="text-2xl md:text-4xl font-bold mb-2">Jelajahi Karya Luar Biasa</h1>
                <p className="text-sm md:text-base text-base-content/70">Temukan artist impian untuk project impian kamu.</p>
            </div>

            {/* Filter Buttons — horizontally scrollable on mobile */}
            <div className="flex gap-2 mb-5 md:mb-8 overflow-x-auto pb-1 scrollbar-hide">
                <Link
                    href="/explore"
                    className={`badge text-s px-3 py-1 md:px-4 md:py-2 h-auto transition whitespace-nowrap shrink-0 ${activeCategory === '' ? 'badge-primary' : 'badge-outline hover:bg-primary hover:text-white'}`}
                >
                    All Styles
                </Link>
                {categories?.map((cat) => (
                    <Link
                        key={cat.id}
                        href={getCategoryHref(cat.slug)}
                        className={`badge text-s px-3 py-1 md:px-4 md:py-2 h-auto transition whitespace-nowrap shrink-0 ${activeCategory === cat.slug ? 'badge-primary' : 'badge-outline hover:bg-primary hover:text-white'}`}
                    >
                        {cat.name}
                    </Link>
                ))}
            </div>

            {/* Gallery Grid */}
            <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-6 lg:gap-8">
                {services?.map((service) => (
                    <div
                        key={service.id}
                        className="group break-inside-avoid mb-3 sm:mb-6 lg:mb-8 rounded-xl shadow-md cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                        onClick={() => setSelectedProduct(service)}
                    >
                        <figure className="relative rounded-xl overflow-hidden bg-base-200">
                            {service.thumbnail_path ? (
                                <img
                                    src={`/storage/${service.thumbnail_path}`}
                                    alt={service.title}
                                    className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-base-content/30">
                                    No image
                                </div>
                            )}
                            {/* Overlay — always visible */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex flex-col justify-end p-3 text-white">
                                <h3 className="font-bold text-sm leading-tight">{service.title}</h3>
                                <p className="text-xs opacity-75">by {service.creator?.name}</p>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="font-semibold text-xs text-primary">from ${service.price}</span>
                                </div>
                            </div>
                        </figure>
                    </div>
                ))}
                
                {services?.length === 0 && (
                    <div className="col-span-full py-12 text-center text-base-content/50">
                        No services found.
                    </div>
                )}
            </div>
        </MainLayout>
    );
}