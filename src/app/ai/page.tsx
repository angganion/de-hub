"use client";

import { useState } from "react";
import { AI_SECTIONS } from "@/lib/constants/ai";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Sparkles, Database, Layers, Bot, MessageSquare,
    ChevronDown, ChevronUp
} from "lucide-react";

const SECTION_ICONS: Record<string, any> = {
    Sparkles, Database, Layers, Bot, MessageSquare,
};

export default function AIPage() {
    const [expandedId, setExpandedId] = useState<string | null>("copilots");

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="AI for Data Engineering"
                subtitle="The definitive guide to leveraging AI in your data engineering workflow — from copilots and RAG pipelines to agentic DataOps and prompt engineering."
                gradient="from-violet-400 to-fuchsia-600"
            />

            {/* Section Tabs */}
            <div className="max-w-5xl mx-auto mb-8 flex flex-wrap gap-2 justify-center">
                {AI_SECTIONS.map(section => {
                    const Icon = SECTION_ICONS[section.icon] || Sparkles;
                    return (
                        <button
                            key={section.id}
                            onClick={() => setExpandedId(expandedId === section.id ? null : section.id)}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                                expandedId === section.id
                                    ? "bg-violet-900/30 border-violet-700 text-violet-300 shadow-lg shadow-violet-900/20"
                                    : "bg-slate-900/50 border-slate-700 text-slate-400 hover:border-slate-500"
                            )}
                        >
                            <Icon className="w-4 h-4" />
                            {section.title}
                        </button>
                    );
                })}
            </div>

            {/* Section Content */}
            <div className="max-w-5xl mx-auto space-y-6">
                {AI_SECTIONS.map(section => {
                    const Icon = SECTION_ICONS[section.icon] || Sparkles;
                    const isExpanded = expandedId === section.id;

                    return (
                        <motion.div
                            key={section.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                <button
                                    onClick={() => setExpandedId(isExpanded ? null : section.id)}
                                    className="w-full text-left p-6 hover:bg-slate-800/20 transition-colors"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-900/40 to-fuchsia-900/40 border border-violet-800/30 flex-shrink-0">
                                            <Icon className="w-5 h-5 text-violet-400" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-base font-bold text-slate-100 mb-1">{section.title}</h3>
                                            <p className="text-xs text-slate-400">{section.description}</p>
                                            <div className="flex flex-wrap gap-1 mt-2">
                                                {section.tools.map(t => (
                                                    <span key={t} className="text-[9px] text-violet-300/70 bg-violet-900/20 px-1.5 py-0.5 rounded">
                                                        {t}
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

                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="border-t border-slate-800 p-6 space-y-6">
                                                {section.content.map((item, i) => (
                                                    <div key={i}>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
                                                            {item.subtitle}
                                                        </h4>
                                                        <p className="text-[11px] text-slate-400 leading-relaxed whitespace-pre-line mb-3">
                                                            {item.text}
                                                        </p>
                                                        {item.codeExample && (
                                                            <pre className="text-[11px] text-slate-300 font-mono leading-relaxed whitespace-pre-wrap bg-slate-950/50 rounded-xl p-4 border border-slate-800 overflow-x-auto">
                                                                {item.codeExample}
                                                            </pre>
                                                        )}
                                                    </div>
                                                ))}

                                                <div className="flex flex-wrap gap-1.5 pt-2">
                                                    {section.tags.map(t => (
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
            </div>
        </div>
    );
}
