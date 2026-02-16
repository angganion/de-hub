"use client";

import { useState } from "react";
import { SYSTEM_DESIGNS } from "@/lib/constants/designs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Search, ChevronDown, ChevronUp, Server, ArrowRight,
    AlertTriangle, Scale, DollarSign, Zap, Target, Shield
} from "lucide-react";

const DIFFICULTY_COLORS: Record<string, string> = {
    Medium: "border-orange-500/50 text-orange-400 bg-orange-500/10",
    Hard: "border-red-500/50 text-red-400 bg-red-500/10",
    Expert: "border-purple-500/50 text-purple-400 bg-purple-500/10",
};

export default function DesignsPage() {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredDesigns = SYSTEM_DESIGNS.filter(d =>
        d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="System Design Gallery"
                subtitle={`${SYSTEM_DESIGNS.length} end-to-end data system designs — the kind you'd whiteboard in a Senior/Staff interview, with architecture, trade-offs, failure modes, and cost analysis.`}
                gradient="from-purple-400 to-pink-600"
            />

            {/* Search */}
            <div className="max-w-5xl mx-auto mb-8">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search designs or tags (e.g., Kafka, CDC, Real-time, IoT)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:border-slate-500 transition-all shadow-xl"
                    />
                </div>
            </div>

            {/* Designs List */}
            <div className="max-w-5xl mx-auto space-y-6">
                <AnimatePresence mode="popLayout">
                    {filteredDesigns.map((design, idx) => {
                        const isExpanded = expandedId === design.id;

                        return (
                            <motion.div
                                key={design.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ delay: idx * 0.05 }}
                            >
                                <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                    {/* Header */}
                                    <button
                                        onClick={() => setExpandedId(isExpanded ? null : design.id)}
                                        className="w-full text-left p-6 hover:bg-slate-800/20 transition-colors"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-800/30 flex-shrink-0">
                                                <Server className="w-6 h-6 text-purple-400" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border", DIFFICULTY_COLORS[design.difficulty])}>
                                                        {design.difficulty.toUpperCase()}
                                                    </span>
                                                    <span className="text-[10px] font-mono text-slate-500">
                                                        ⏱ {design.estimatedTime}
                                                    </span>
                                                </div>
                                                <h3 className="text-lg font-bold text-slate-100 mb-1">{design.title}</h3>
                                                <p className="text-xs text-slate-400 mb-2">{design.subtitle}</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {design.tags.map(tag => (
                                                        <span key={tag} className="text-[9px] text-slate-400 bg-slate-800/50 px-1.5 py-0.5 rounded">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            {isExpanded
                                                ? <ChevronUp className="w-5 h-5 text-slate-500 flex-shrink-0" />
                                                : <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                                            }
                                        </div>
                                    </button>

                                    {/* Expanded Content */}
                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="border-t border-slate-800 p-6 space-y-8">
                                                    {/* Problem Statement */}
                                                    <div>
                                                        <p className="text-xs text-slate-300 leading-relaxed">{design.description}</p>
                                                    </div>

                                                    {/* Requirements */}
                                                    <div className="grid md:grid-cols-2 gap-6">
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                <Target className="w-3.5 h-3.5 text-blue-400" /> Functional Requirements
                                                            </h4>
                                                            <ul className="space-y-1.5">
                                                                {design.requirements.functional.map((r, i) => (
                                                                    <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                                                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" />
                                                                        {r}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                <Zap className="w-3.5 h-3.5 text-amber-400" /> Non-Functional Requirements
                                                            </h4>
                                                            <ul className="space-y-1.5">
                                                                {design.requirements.nonFunctional.map((r, i) => (
                                                                    <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                                                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-amber-500 flex-shrink-0" />
                                                                        {r}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>

                                                    {/* Architecture Components */}
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                            <Server className="w-3.5 h-3.5 text-purple-400" /> Architecture Components
                                                        </h4>
                                                        <div className="overflow-x-auto">
                                                            <table className="w-full text-[11px]">
                                                                <thead>
                                                                    <tr className="text-slate-500 border-b border-slate-800">
                                                                        <th className="text-left py-2 px-3">Component</th>
                                                                        <th className="text-left py-2 px-3">Technology</th>
                                                                        <th className="text-left py-2 px-3">Purpose</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody className="text-slate-300">
                                                                    {design.architecture.components.map((c, i) => (
                                                                        <tr key={i} className="border-b border-slate-800/30">
                                                                            <td className="py-2 px-3 font-medium text-slate-200">{c.name}</td>
                                                                            <td className="py-2 px-3 text-cyan-400 font-mono">{c.technology}</td>
                                                                            <td className="py-2 px-3 text-slate-400">{c.purpose}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>

                                                    {/* Data Flow */}
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                            <ArrowRight className="w-3.5 h-3.5 text-green-400" /> Data Flow
                                                        </h4>
                                                        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800">
                                                            {design.architecture.dataFlow.map((step, i) => (
                                                                <div key={i} className="flex items-start gap-3 mb-2 last:mb-0">
                                                                    <span className="text-[10px] font-mono text-slate-600 mt-0.5 flex-shrink-0 w-4 text-right">{i + 1}.</span>
                                                                    <p className="text-[11px] text-slate-300 font-mono">{step}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Key Decisions */}
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                            <Scale className="w-3.5 h-3.5 text-violet-400" /> Key Design Decisions
                                                        </h4>
                                                        <div className="space-y-3">
                                                            {design.keyDecisions.map((d, i) => (
                                                                <div key={i} className="bg-slate-900/50 rounded-lg p-3 border border-slate-800">
                                                                    <p className="text-[11px] font-bold text-slate-200 mb-1">{d.decision}</p>
                                                                    <p className="text-[11px] text-slate-400">{d.reasoning}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Failure Modes */}
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                            <AlertTriangle className="w-3.5 h-3.5 text-red-400" /> Failure Modes & Mitigations
                                                        </h4>
                                                        <div className="space-y-2">
                                                            {design.failureModes.map((f, i) => (
                                                                <div key={i} className="grid md:grid-cols-2 gap-2 bg-red-950/10 rounded-lg p-3 border border-red-900/20">
                                                                    <div>
                                                                        <p className="text-[10px] text-red-400 font-mono uppercase mb-1">Failure</p>
                                                                        <p className="text-[11px] text-slate-300">{f.failure}</p>
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-[10px] text-green-400 font-mono uppercase mb-1">Mitigation</p>
                                                                        <p className="text-[11px] text-slate-300">{f.mitigation}</p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Scaling & Cost */}
                                                    <div className="grid md:grid-cols-2 gap-6">
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                <Zap className="w-3.5 h-3.5 text-yellow-400" /> Scaling Strategy
                                                            </h4>
                                                            <p className="text-[11px] text-slate-400 leading-relaxed">{design.scalingStrategy}</p>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Cost Considerations
                                                            </h4>
                                                            <p className="text-[11px] text-slate-400 leading-relaxed">{design.costConsiderations}</p>
                                                        </div>
                                                    </div>

                                                    {/* Alternatives */}
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                            <Shield className="w-3.5 h-3.5 text-slate-400" /> Alternative Approaches
                                                        </h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {design.alternatives.map(a => (
                                                                <span key={a} className="text-[10px] text-slate-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                                                                    {a}
                                                                </span>
                                                            ))}
                                                        </div>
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

                {filteredDesigns.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-500 font-mono">No designs found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
