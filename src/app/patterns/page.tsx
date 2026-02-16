"use client";

import { useState } from "react";
import { PATTERNS } from "@/lib/constants/patterns";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
    Layers, Zap, Infinity, CheckCircle2, AlertTriangle,
    Network, Globe, GitMerge, Radio, Waves, Cpu, ChevronDown
} from "lucide-react";

const PATTERN_ICONS: Record<string, any> = {
    medallion: Layers,
    lambda: Zap,
    kappa: Infinity,
    "data-mesh": Network,
    "data-fabric": Globe,
    "unified-batch-stream": GitMerge,
    "event-driven": Radio,
    "streaming-lakehouse": Waves,
    "iot-architecture": Cpu
};

export default function PatternsPage() {
    const [expandedDiagram, setExpandedDiagram] = useState<string | null>(null);

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Architecture Patterns"
                subtitle="Standard architectural blueprints for building modern, scalable, and resilient data systems."
                gradient="from-slate-400 to-blue-500"
            />

            <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
                {PATTERNS.map((pattern, idx) => {
                    const Icon = PATTERN_ICONS[pattern.id] || Layers;
                    const isExpanded = expandedDiagram === pattern.id;
                    return (
                        <motion.div
                            key={pattern.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.05 }}
                        >
                            <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                <div className="grid grid-cols-1 lg:grid-cols-12">
                                    <div className="lg:col-span-4 bg-slate-900/50 p-8 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-slate-800">
                                        <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 mb-4">
                                            <Icon className="w-12 h-12 text-slate-400" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-100 mb-2">{pattern.title}</h3>
                                        <p className="text-xs text-slate-500 font-mono italic">
                                            {pattern.id.toUpperCase().replace(/-/g, " ")}
                                        </p>
                                    </div>

                                    <div className="lg:col-span-8 p-8">
                                        <p className="text-slate-300 leading-relaxed mb-8">
                                            {pattern.description}
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-200 mb-4">
                                                    Advantages
                                                </h4>
                                                <ul className="space-y-2">
                                                    {pattern.pros.map((pro, pIdx) => (
                                                        <li key={pIdx} className="text-xs text-slate-400 flex items-start gap-2">
                                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-500 flex-shrink-0" />
                                                            {pro}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-200 mb-4">
                                                    Challenges
                                                </h4>
                                                <ul className="space-y-2">
                                                    {pattern.cons.map((con, cIdx) => (
                                                        <li key={cIdx} className="text-xs text-slate-400 flex items-start gap-2">
                                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-500 flex-shrink-0" />
                                                            {con}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 mb-4">
                                            <h4 className="text-xs font-bold text-slate-300 mb-2 uppercase tracking-wider">Best use case:</h4>
                                            <p className="text-xs text-slate-400 italic">&quot;{pattern.whenToUse}&quot;</p>
                                        </div>

                                        {/* Mermaid Diagram Toggle */}
                                        {pattern.diagram && (
                                            <button
                                                onClick={() => setExpandedDiagram(isExpanded ? null : pattern.id)}
                                                className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors"
                                            >
                                                <ChevronDown className={cn("w-4 h-4 transition-transform", isExpanded && "rotate-180")} />
                                                {isExpanded ? "Hide" : "Show"} Architecture Diagram
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Expandable Mermaid Code Block */}
                                <AnimatePresence>
                                    {isExpanded && pattern.diagram && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="border-t border-slate-800 bg-slate-950/50 p-6">
                                                <pre className="text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed bg-slate-900/80 rounded-lg p-4 border border-slate-800 overflow-x-auto">
                                                    <code>{pattern.diagram}</code>
                                                </pre>
                                                <p className="text-[10px] text-slate-600 mt-2 font-mono">
                                                    Mermaid.js diagram — paste into mermaid.live to visualize
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </GlassPanel>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
