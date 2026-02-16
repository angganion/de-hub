"use client";

import { useState, useMemo } from "react";
import { PRACTICES } from "@/lib/constants/practices";
import type { PracticeCategory } from "@/lib/constants/practices";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Search, ChevronDown, ChevronUp, CheckCircle, XCircle } from "lucide-react";

export default function PracticesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<PracticeCategory | "All">("All");
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const categories: (PracticeCategory | "All")[] = ["All", "Pipeline Design", "Data Modeling", "Performance", "Observability", "Security", "Cost Optimization"];

    const filteredPractices = useMemo(() => {
        return PRACTICES.filter(p => {
            const matchesSearch =
                p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesCat = activeCategory === "All" || p.category === activeCategory;
            return matchesSearch && matchesCat;
        });
    }, [searchQuery, activeCategory]);

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Best Practices & Anti-Patterns"
                subtitle={`${PRACTICES.length} field-tested practices organized by category — each with a clear ✅ Do / ❌ Don't format, code examples, and explanations.`}
                gradient="from-orange-400 to-red-600"
            />

            {/* Filters */}
            <div className="max-w-5xl mx-auto mb-8">
                <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search practices or tags (e.g., idempotency, partitioning, dbt)..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:border-slate-500 transition-all shadow-xl"
                    />
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                                activeCategory === cat
                                    ? "bg-orange-900/30 border-orange-700 text-orange-300"
                                    : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500"
                            )}
                        >
                            {cat.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            {/* Practices */}
            <div className="max-w-5xl mx-auto space-y-3">
                <AnimatePresence mode="popLayout">
                    {filteredPractices.map(practice => {
                        const isExpanded = expandedId === practice.id;
                        return (
                            <motion.div
                                key={practice.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                            >
                                <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                    <button
                                        onClick={() => setExpandedId(isExpanded ? null : practice.id)}
                                        className="w-full text-left p-5 hover:bg-slate-800/20 transition-colors"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <span className="text-[10px] font-mono text-slate-500 bg-slate-800 px-2 py-0.5 rounded border border-slate-700 mb-2 inline-block">
                                                    {practice.category.toUpperCase()}
                                                </span>
                                                <h3 className="text-sm font-bold text-slate-100 mb-3">{practice.title}</h3>
                                                <div className="space-y-2">
                                                    <div className="flex items-start gap-2">
                                                        <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                                                        <p className="text-[11px] text-green-300/80">{practice.doThis}</p>
                                                    </div>
                                                    <div className="flex items-start gap-2">
                                                        <XCircle className="w-3.5 h-3.5 text-red-500 mt-0.5 flex-shrink-0" />
                                                        <p className="text-[11px] text-red-300/80">{practice.dontDoThis}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            {isExpanded
                                                ? <ChevronUp className="w-5 h-5 text-slate-500 flex-shrink-0" />
                                                : <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                                            }
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="border-t border-slate-800 p-5 space-y-4">
                                                    <p className="text-xs text-slate-400 leading-relaxed">{practice.explanation}</p>

                                                    {practice.codeExample && (
                                                        <pre className="text-[11px] text-slate-300 font-mono leading-relaxed whitespace-pre-wrap bg-slate-950/50 rounded-xl p-4 border border-slate-800 overflow-x-auto">
                                                            {practice.codeExample}
                                                        </pre>
                                                    )}

                                                    <div className="flex flex-wrap gap-1.5">
                                                        {practice.tags.map(t => (
                                                            <span key={t} className="text-[9px] text-slate-400 bg-slate-800/50 px-1.5 py-0.5 rounded">
                                                                {t}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </GlassPanel>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {filteredPractices.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-500 font-mono">No practices found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
