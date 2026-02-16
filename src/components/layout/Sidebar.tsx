"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Database, LayoutGrid, Map, Box, GitCompare, Book,
    BookOpen, RefreshCw, Code2, TrendingUp, Brain, Menu, X,
    MessageSquare, Briefcase, Server, BookMarked, FolderKanban,
    ShieldCheck, Sparkles, Search, ChevronDown, PanelLeftClose, PanelLeft
} from "lucide-react";
import { useState, useEffect } from "react";

interface NavItem {
    name: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
    label: string;
    items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
    {
        label: "Core",
        items: [
            { name: "Pipeline", href: "/", icon: Database },
            { name: "Tools", href: "/tools", icon: LayoutGrid },
            { name: "Roadmap", href: "/roadmap", icon: Map },
            { name: "Trends", href: "/trends", icon: TrendingUp },
        ],
    },
    {
        label: "Learn",
        items: [
            { name: "Concepts", href: "/concepts", icon: BookOpen },
            { name: "Lifecycle", href: "/lifecycle", icon: RefreshCw },
            { name: "Patterns", href: "/patterns", icon: Box },
            { name: "Books", href: "/books", icon: BookMarked },
            { name: "AI for DE", href: "/ai", icon: Sparkles },
        ],
    },
    {
        label: "Practice",
        items: [
            { name: "Quiz", href: "/quiz", icon: Brain },
            { name: "Interview", href: "/interview", icon: MessageSquare },
            { name: "Designs", href: "/designs", icon: Server },
            { name: "Projects", href: "/projects", icon: FolderKanban },
        ],
    },
    {
        label: "Reference",
        items: [
            { name: "Cheatsheets", href: "/cheatsheets", icon: Code2 },
            { name: "Glossary", href: "/glossary", icon: Book },
            { name: "Compare", href: "/compare", icon: GitCompare },
            { name: "Practices", href: "/practices", icon: ShieldCheck },
        ],
    },
    {
        label: "Career",
        items: [
            { name: "Careers", href: "/careers", icon: Briefcase },
            { name: "Jobs", href: "/jobs", icon: Search },
        ],
    },
];

/* ── Desktop Sidebar Group ──────────────────────────────────────── */
function SidebarGroup({
    group,
    pathname,
    collapsed,
}: {
    group: NavGroup;
    pathname: string;
    collapsed: boolean;
}) {
    const [open, setOpen] = useState(true);
    const hasActive = group.items.some((i) => i.href === pathname);

    return (
        <div className="mb-1">
            {!collapsed && (
                <button
                    onClick={() => setOpen(!open)}
                    className={cn(
                        "flex items-center justify-between w-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider rounded-md transition-colors",
                        hasActive
                            ? "text-blue-400"
                            : "text-slate-500 hover:text-slate-300"
                    )}
                >
                    {group.label}
                    <ChevronDown
                        className={cn(
                            "w-3 h-3 transition-transform duration-200",
                            !open && "-rotate-90"
                        )}
                    />
                </button>
            )}
            {collapsed && <div className="mx-auto my-2 w-6 border-t border-slate-800/80" />}
            <AnimatePresence initial={false}>
                {(collapsed || open) && (
                    <motion.div
                        initial={collapsed ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        {group.items.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    title={item.name}
                                    className={cn(
                                        "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 group relative",
                                        collapsed && "justify-center px-2",
                                        isActive
                                            ? "text-white bg-gradient-to-r from-blue-600/30 to-blue-500/10 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.2)]"
                                            : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                                    )}
                                >
                                    <item.icon
                                        className={cn(
                                            "w-4 h-4 flex-shrink-0",
                                            isActive
                                                ? "text-blue-400"
                                                : "text-slate-500 group-hover:text-slate-300"
                                        )}
                                    />
                                    {!collapsed && <span>{item.name}</span>}
                                    {isActive && (
                                        <motion.div
                                            layoutId="sidebar-active"
                                            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-blue-400 rounded-r-full"
                                            transition={{
                                                type: "spring",
                                                bounce: 0.2,
                                                duration: 0.5,
                                            }}
                                        />
                                    )}
                                    {/* Tooltip for collapsed mode */}
                                    {collapsed && (
                                        <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-slate-200 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl border border-slate-700/50">
                                            {item.name}
                                        </div>
                                    )}
                                </Link>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* ── Main Sidebar Component ─────────────────────────────────────── */
export const Sidebar = ({
    collapsed,
    setCollapsed,
}: {
    collapsed: boolean;
    setCollapsed: (v: boolean) => void;
}) => {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    return (
        <>
            {/* ─── Mobile Top Bar ──────────────────────────────── */}
            <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#0a0f1a]/90 backdrop-blur-xl border-b border-slate-800/50 px-4 py-3 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Database className="text-white w-4 h-4" />
                    </div>
                    <span className="font-bold text-slate-100 text-sm">DE Hub</span>
                </Link>
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="text-slate-400 hover:text-slate-100 transition-colors p-2 -mr-2 rounded-lg hover:bg-slate-800/50"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? (
                        <X className="w-5 h-5" />
                    ) : (
                        <Menu className="w-5 h-5" />
                    )}
                </button>
            </div>

            {/* ─── Mobile Slide-Over Menu ──────────────────────── */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="md:hidden fixed top-0 left-0 bottom-0 w-72 z-50 bg-[#0a0f1a]/95 backdrop-blur-xl border-r border-slate-800/50 overflow-y-auto"
                        >
                            {/* Mobile header */}
                            <div className="flex items-center justify-between p-4 border-b border-slate-800/50">
                                <Link
                                    href="/"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-2.5"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                                        <Database className="text-white w-4 h-4" />
                                    </div>
                                    <span className="font-bold text-slate-100 text-sm">
                                        DE Hub
                                    </span>
                                </Link>
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800/50"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Mobile nav groups */}
                            <div className="p-3 space-y-1">
                                {NAV_GROUPS.map((group) => (
                                    <div key={group.label} className="mb-3">
                                        <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                                            {group.label}
                                        </div>
                                        {group.items.map((item) => {
                                            const isActive = pathname === item.href;
                                            return (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => setMobileOpen(false)}
                                                    className={cn(
                                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative",
                                                        isActive
                                                            ? "text-white bg-gradient-to-r from-blue-600/25 to-transparent"
                                                            : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 active:bg-slate-800/80"
                                                    )}
                                                >
                                                    <item.icon
                                                        className={cn(
                                                            "w-4 h-4",
                                                            isActive
                                                                ? "text-blue-400"
                                                                : "text-slate-500"
                                                        )}
                                                    />
                                                    {item.name}
                                                    {isActive && (
                                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-blue-400 rounded-r-full" />
                                                    )}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* ─── Desktop Sidebar ─────────────────────────────── */}
            <aside
                className={cn(
                    "hidden md:flex flex-col fixed top-0 left-0 bottom-0 z-40 bg-[#0a0f1a]/80 backdrop-blur-xl border-r border-slate-800/50 transition-all duration-300",
                    collapsed ? "w-[60px]" : "w-[220px]"
                )}
            >
                {/* Logo */}
                <div
                    className={cn(
                        "flex items-center border-b border-slate-800/50 h-14 px-3",
                        collapsed ? "justify-center" : "justify-between"
                    )}
                >
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
                            <Database className="text-white w-4 h-4" />
                        </div>
                        {!collapsed && (
                            <span className="font-bold text-slate-100 text-sm">
                                DE Hub
                            </span>
                        )}
                    </Link>
                    {!collapsed && (
                        <button
                            onClick={() => setCollapsed(true)}
                            className="text-slate-500 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800/50 transition-colors"
                            title="Collapse sidebar"
                        >
                            <PanelLeftClose className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Nav groups */}
                <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1 scrollbar-none">
                    {NAV_GROUPS.map((group) => (
                        <SidebarGroup
                            key={group.label}
                            group={group}
                            pathname={pathname}
                            collapsed={collapsed}
                        />
                    ))}
                </div>

                {/* Expand button at bottom (visible when collapsed) */}
                {collapsed && (
                    <div className="border-t border-slate-800/50 p-2">
                        <button
                            onClick={() => setCollapsed(false)}
                            className="w-full flex items-center justify-center p-2 text-slate-500 hover:text-slate-200 rounded-lg hover:bg-slate-800/50 transition-colors"
                            title="Expand sidebar"
                        >
                            <PanelLeft className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </aside>
        </>
    );
};
