"use client";

import { useState, useMemo } from "react";
import { CONCEPTS } from "@/lib/constants/concepts";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Search, BookOpen, Lightbulb, Wrench, Link2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ConceptsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<string>("All");

    const categories = useMemo(() => {
        const cats = Array.from(new Set(CONCEPTS.map(c => c.category))).sort();
        return ["All", ...cats];
    }, []);

    const filteredConcepts = CONCEPTS.filter(c => {
        const matchesSearch =
            c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === "All" || c.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Concepts Deep-Dive"
                subtitle="Master the foundational concepts behind every data engineering tool and architecture."
                gradient="from-violet-400 to-purple-600"
            />

            <div className="max-w-4xl mx-auto mb-8">
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search concepts (e.g., Replication, ACID, Streaming)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:border-violet-500 transition-all shadow-xl"
                    />
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                                activeCategory === cat
                                    ? "bg-violet-500/20 border-violet-500/50 text-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.2)]"
                                    : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                            )}
                        >
                            {cat.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
                <AnimatePresence mode="popLayout">
                    {filteredConcepts.map((concept) => (
                        <motion.div
                            key={concept.id}
                            layout
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.25 }}
                        >
                            <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                {/* Header */}
                                <div className="p-6 pb-4 flex items-start justify-between gap-4">
                                    <div>
                                        <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20 mb-2 inline-block">
                                            {concept.category.toUpperCase()}
                                        </span>
                                        <h3 className="text-xl font-bold text-slate-100 mt-1">{concept.title}</h3>
                                        <p className="text-[10px] text-slate-600 font-mono mt-1">{concept.source}</p>
                                    </div>
                                    <BookOpen className="w-5 h-5 text-violet-400 flex-shrink-0 mt-1" />
                                </div>

                                {/* Description */}
                                <div className="px-6 pb-4">
                                    <p className="text-sm text-slate-400 leading-relaxed">{concept.description}</p>
                                </div>

                                {/* Key Takeaway */}
                                <div className="mx-6 mb-4 bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Lightbulb className="w-4 h-4 text-slate-400" />
                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Key Takeaway</h4>
                                    </div>
                                    <p className="text-xs text-slate-300 leading-relaxed">{concept.keyTakeaway}</p>
                                </div>

                                {/* Analogy */}
                                {concept.analogy && (
                                    <div className="mx-6 mb-4 bg-slate-800/30 rounded-lg p-4 border border-slate-800">
                                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Real-world analogy</h4>
                                        <p className="text-xs text-slate-400 italic leading-relaxed">{concept.analogy}</p>
                                    </div>
                                )}

                                {/* Footer: Related Tools & Terms */}
                                <div className="border-t border-slate-800 bg-slate-900/30 px-6 py-4 flex flex-col md:flex-row gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-1.5 mb-2">
                                            <Wrench className="w-3 h-3 text-slate-500" />
                                            <span className="text-[10px] font-bold text-slate-400 uppercase">Related Tools</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {concept.relatedTools.map(tool => (
                                                <span key={tool} className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                                                    {tool}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-1.5 mb-2">
                                            <Link2 className="w-3 h-3 text-slate-500" />
                                            <span className="text-[10px] font-bold text-slate-400 uppercase">Related Terms</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {concept.relatedTerms.map(term => (
                                                <span key={term} className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                                                    {term}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </GlassPanel>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {filteredConcepts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-500 font-mono">No concepts found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
