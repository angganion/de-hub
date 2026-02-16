"use client";

import { useState } from "react";
import { COMPARISONS } from "@/lib/constants/comparisons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function ComparePage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredComparisons = COMPARISONS.filter(comp =>
        comp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.tools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Tool Comparisons"
                subtitle={`${COMPARISONS.length} side-by-side comparisons to help you choose the right tool for your data engineering use case.`}
                gradient="from-green-400 to-emerald-600"
            />

            <div className="max-w-3xl mx-auto mb-12">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search comparisons (e.g., Kafka, Batch, Lakehouse)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:border-emerald-500 transition-all shadow-xl"
                    />
                </div>
            </div>

            <div className="space-y-20 max-w-5xl mx-auto">
                {filteredComparisons.map((comp, idx) => (
                    <motion.div
                        key={comp.category}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.05 }}
                    >
                        <div className="mb-6 flex items-center gap-4">
                            <div className="h-px flex-1 bg-slate-800" />
                            <h3 className="text-xl font-bold text-slate-100 font-mono tracking-tighter uppercase text-center">
                                {comp.category}
                            </h3>
                            <div className="h-px flex-1 bg-slate-800" />
                        </div>

                        <GlassPanel className="p-0 overflow-x-auto border-slate-800">
                            <table className="w-full text-left border-collapse min-w-[600px]">
                                <thead>
                                    <tr className="bg-slate-900/80 border-b border-slate-800">
                                        <th className="p-4 text-xs font-bold text-emerald-400 uppercase tracking-widest border-r border-slate-800 w-1/5">
                                            Feature
                                        </th>
                                        {comp.tools.map((tool) => (
                                            <th key={tool} className="p-4 text-sm font-bold text-slate-100 text-center border-r border-slate-800 last:border-r-0">
                                                {tool}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {comp.features.map((feature) => (
                                        <tr key={feature.name} className="border-b border-slate-800/50 last:border-b-0 hover:bg-slate-800/20 transition-colors">
                                            <td className="p-4 text-xs font-bold text-slate-300 font-mono border-r border-slate-800">
                                                {feature.name}
                                            </td>
                                            {feature.values.map((val, vIdx) => (
                                                <td key={vIdx} className="p-4 text-[11px] text-slate-400 text-center border-r border-slate-800 last:border-r-0 leading-relaxed">
                                                    {val}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </GlassPanel>
                    </motion.div>
                ))}
            </div>

            {filteredComparisons.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-slate-500 font-mono">No comparisons found matching &quot;{searchQuery}&quot;.</p>
                </div>
            )}

            <div className="mt-20 text-center">
                <p className="text-slate-500 text-xs font-mono">
                    * Comparisons based on official documentation and industry consensus as of early 2026.
                </p>
            </div>
        </div>
    );
}

