"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Database, LayoutGrid, Map, Box, GitCompare, Book,
    BookOpen, RefreshCw, Code2, TrendingUp, Brain, HelpCircle, Menu, X
} from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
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
];

export const Navbar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-6xl">
            <div className="glass-panel py-2 px-3 md:px-4 flex items-center justify-between shadow-2xl bg-slate-900/60 transition-all hover:bg-slate-900/80">
                <div className="flex items-center gap-2 mr-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                        <Database className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold hidden sm:inline-block text-slate-100 text-sm">DE Hub</span>
                </div>

                {/* Mobile menu toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-slate-400 hover:text-slate-100 transition-colors"
                >
                    {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-0.5">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "relative px-2 lg:px-2.5 py-1.5 text-[11px] lg:text-xs font-medium transition-colors rounded-lg flex items-center gap-1",
                                    isActive ? "text-cyan-400" : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                                )}
                            >
                                <item.icon className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">{item.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-active"
                                        className="absolute inset-0 bg-cyan-400/10 rounded-lg -z-10"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Mobile dropdown */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden mt-2 glass-panel bg-slate-900/90 p-3 shadow-2xl"
                >
                    <div className="grid grid-cols-3 gap-2">
                        {NAV_ITEMS.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] font-medium transition-colors",
                                        isActive ? "text-cyan-400 bg-cyan-400/10" : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                                    )}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>
                </motion.div>
            )}
        </nav>
    );
};
