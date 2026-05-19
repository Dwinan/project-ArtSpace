import { Link } from '@inertiajs/react';
import { BookOpen, FolderGit2, LayoutGrid, Inbox, ShoppingBag } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { index as dashboardPortfolioIndex } from '@/routes/dashboard/portfolio';
import { index as dashboardServicesIndex } from '@/routes/dashboard/services';
import { index as dashboardCommissionsIndex } from '@/routes/dashboard/commissions';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Portfolio',
        href: dashboardPortfolioIndex(),
        icon: FolderGit2,
    },
    {
        title: 'Services',
        href: dashboardServicesIndex(),
        icon: BookOpen,
    },
    {
        title: 'Commissions',
        href: dashboardCommissionsIndex(),
        icon: Inbox,
    },
    {
        title: 'My Purchases',
        href: '/dashboard/purchases',
        icon: ShoppingBag,
    },
];

const footerNavItems: NavItem[] = [];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
