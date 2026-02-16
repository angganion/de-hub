"use client";

import { useState } from "react";
import Link from "next/link";
import { TOOLS } from "@/lib/constants/tools";
import { ToolCategory } from "@/types";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

const CATEGORIES: ToolCategory[] = [
    "Orchestration",
    "Ingestion/Streaming",
    "Processing",
    "Storage/Table Format",
    "Transformation",
    "Cloud Platforms & Managed Services",
    "BI/Visualization",
    "Infrastructure",
    "Data Quality"
];

export default function ToolsPage() {
    const [activeCategory, setActiveCategory] = useState<ToolCategory | "All">("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredTools = TOOLS.filter(tool => {
        const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
        const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tool.tagline.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Data Engineering Tools"
                subtitle="Explore the modern stack of tools used to build scalable and reliable data pipelines."
            />

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <button
                        onClick={() => setActiveCategory("All")}
                        className={cn(
                            "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                            activeCategory === "All"
                                ? "bg-cyan-500 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                                : "bg-slate-900/50 border-slate-700 text-slate-400 hover:border-slate-500"
                        )}
                    >
                        ALL TOOLS
                    </button>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                                activeCategory === cat
                                    ? "bg-cyan-500 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                                    : "bg-slate-900/50 border-slate-700 text-slate-400 hover:border-slate-500"
                            )}
                        >
                            {cat.toUpperCase()}
                        </button>
                    ))}
                </div>

                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search tools..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500 text-slate-200 transition-all"
                    />
                </div>
            </div>

            {/* Tools Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
                <AnimatePresence mode="popLayout">
                    {filteredTools.map((tool) => (
                        <motion.div
                            key={tool.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                        >
                            <GlassPanel
                                accentColor={cn("border-t-2 border-" + tool.color)}
                                className="h-full flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={cn("p-2 rounded-lg bg-slate-900/80 border border-slate-700", "text-" + tool.color)}>
                                            <ToolIcon name={tool.icon} className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-100">{tool.name}</h3>
                                            <span className="text-[10px] text-slate-500 font-mono tracking-tight">{tool.category}</span>
                                        </div>
                                    </div>
                                    <p className="text-sm text-slate-400 leading-relaxed mb-6">
                                        {tool.tagline}
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex flex-wrap gap-1">
                                        {tool.features.slice(0, 3).map(f => (
                                            <span key={f} className="text-[9px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                    <Link href={`/tools/${tool.slug}`} className="block w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-100 transition-colors border border-slate-700 text-center">
                                        View Details
                                    </Link>
                                </div>
                            </GlassPanel>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredTools.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-slate-500 font-mono">No tools found matching your criteria.</p>
                </div>
            )}
        </div>
    );
}
