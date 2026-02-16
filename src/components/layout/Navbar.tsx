"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Database, LayoutGrid, Map, Box, GitCompare, Book,
    BookOpen, RefreshCw, Code2, TrendingUp, Brain, Menu, X,
    MessageSquare, Briefcase, Server, BookMarked, FolderKanban,
    ShieldCheck, Sparkles, Search
} from "lucide-react";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
    // Core learning
    { name: "Pipeline", href: "/", icon: Database },
    { name: "Tools", href: "/tools", icon: LayoutGrid },
    { name: "Roadmap", href: "/roadmap", icon: Map },
    { name: "Concepts", href: "/concepts", icon: BookOpen },
    { name: "Lifecycle", href: "/lifecycle", icon: RefreshCw },
    { name: "Patterns", href: "/patterns", icon: Box },
    { name: "Compare", href: "/compare", icon: GitCompare },
    { name: "Cheatsheets", href: "/cheatsheets", icon: Code2 },
    { name: "Trends", href: "/trends", icon: TrendingUp },
    { name: "Quiz", href: "/quiz", icon: Brain },
    { name: "Glossary", href: "/glossary", icon: Book },
    // New features
    { name: "Interview", href: "/interview", icon: MessageSquare },
    { name: "Careers", href: "/careers", icon: Briefcase },
    { name: "Designs", href: "/designs", icon: Server },
    { name: "Books", href: "/books", icon: BookMarked },
    { name: "Projects", href: "/projects", icon: FolderKanban },
    { name: "Practices", href: "/practices", icon: ShieldCheck },
    { name: "AI", href: "/ai", icon: Sparkles },
    { name: "Jobs", href: "/jobs", icon: Search },
];

export const Navbar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <nav className="fixed top-0 sm:top-6 left-0 sm:left-1/2 sm:-translate-x-1/2 z-50 w-full sm:px-4 sm:max-w-6xl">
            <div className="glass-panel py-2 px-3 md:px-4 flex items-center justify-between shadow-2xl bg-[#0d1525]/80 transition-all hover:bg-[#0d1525]/90 rounded-none sm:rounded-xl">
                <Link href="/" className="flex items-center gap-2 mr-3">
                    <div className="w-8 h-8 rounded-lg bg-[#4f8fff] flex items-center justify-center flex-shrink-0">
                        <Database className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold hidden sm:inline-block text-slate-100 text-sm">DE Hub</span>
                </Link>

                {/* Mobile menu toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-slate-400 hover:text-slate-100 transition-colors p-2 -mr-2"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-0.5 overflow-x-auto scrollbar-none max-w-[calc(100vw-200px)]">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "relative px-2 lg:px-2.5 py-1.5 text-[11px] lg:text-xs font-medium transition-colors rounded-lg flex items-center gap-1",
                                    isActive ? "text-white" : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/50"
                                )}
                            >
                                <item.icon className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">{item.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-active"
                                        className="absolute inset-0 bg-slate-700/40 rounded-lg -z-10"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Mobile dropdown - fullscreen overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm -z-10"
                            onClick={() => setIsOpen(false)}
                            style={{ top: 0 }}
                        />
                        {/* Menu */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="md:hidden mt-1 sm:mt-2 glass-panel bg-[#0d1525]/95 p-4 shadow-2xl mx-0 sm:mx-0 rounded-none sm:rounded-xl"
                        >
                            <div className="grid grid-cols-4 gap-2 max-h-[70vh] overflow-y-auto">
                                {NAV_ITEMS.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            className={cn(
                                                "flex flex-col items-center gap-1.5 p-3 rounded-xl text-[11px] font-medium transition-colors",
                                                isActive ? "text-white bg-slate-700/40" : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/50"
                                            )}
                                        >
                                            <item.icon className="w-5 h-5" />
                                            {item.name}
                                        </Link>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
};
