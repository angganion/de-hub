"use client";

import { useState, useMemo } from "react";
import { GLOSSARY } from "@/lib/constants/glossary";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Search, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function GlossaryPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<string>("All");

    const categories = useMemo(() => {
        const cats = Array.from(new Set(GLOSSARY.map(g => g.category))).sort();
        return ["All", ...cats];
    }, []);

    const filteredTerms = GLOSSARY.filter(item => {
        const matchesSearch =
            item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.definition.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === "All" || item.category === activeCategory;
        return matchesSearch && matchesCategory;
    }).sort((a, b) => a.term.localeCompare(b.term));

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Technical Glossary"
                subtitle={`${GLOSSARY.length} essential terms and concepts from the Data Engineering world.`}
                gradient="from-amber-400 to-orange-600"
            />

            <div className="max-w-4xl mx-auto mb-8">
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search terminology (e.g., ACID, CDC, Parquet, Sharding)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:border-amber-500 transition-all shadow-xl"
                    />
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-2 justify-center">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                                activeCategory === cat
                                    ? "bg-slate-800 border-slate-600 text-slate-200"
                                    : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                            )}
                        >
                            {cat.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-w-4xl mx-auto">
                <p className="text-xs text-slate-600 font-mono text-center mb-6">
                    Showing {filteredTerms.length} of {GLOSSARY.length} terms
                </p>

                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {filteredTerms.map((item) => (
                            <motion.div
                                key={item.term}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                <GlassPanel className="p-6 border-slate-800 hover:bg-slate-800/20 group">
                                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                                        <div className="md:w-1/3 flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                            <h3 className="text-lg font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
                                                {item.term}
                                            </h3>
                                        </div>
                                        <div className="md:w-2/3">
                                            <span className="text-[10px] font-mono text-slate-500 mb-2 inline-block bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                                                {item.category.toUpperCase()}
                                            </span>
                                            <p className="text-slate-400 text-sm leading-relaxed">
                                                {item.definition}
                                            </p>
                                            {item.example && (
                                                <div className="mt-3 flex items-start gap-2 text-xs text-slate-500 italic bg-slate-900/50 p-3 rounded-lg border border-slate-800/50">
                                                    <Info className="w-3 h-3 mt-0.5 flex-shrink-0 text-amber-500/50" />
                                                    <p>Example: {item.example}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </GlassPanel>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredTerms.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-slate-500 font-mono">No terms found matching &quot;{searchQuery}&quot;.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
