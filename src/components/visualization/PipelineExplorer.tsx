"use client";

import { useState } from "react";
import Link from "next/link";
import { PIPELINE_LAYERS, PIPELINE_PATTERNS } from "@/lib/constants/pipeline";
import { TOOLS } from "@/lib/constants/tools";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import type { PipelineLayer, PipelinePattern, PipelinePatternStep } from "@/types";

// ─── Animation ─────────────────────────────────────────────
const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay },
});

// ─── Color map ─────────────────────────────────────────────
const colorMap: Record<string, {
    bg: string; border: string; text: string; accent: string;
    dotBg: string; iconBg: string; iconBorder: string; gradFrom: string; gradTo: string;
}> = {
    blue: { bg: "bg-blue-950/40", border: "border-blue-500/25", text: "text-blue-300", accent: "bg-blue-500", dotBg: "bg-blue-900/60", iconBg: "bg-blue-500/15", iconBorder: "border-blue-400/30", gradFrom: "from-blue-500/20", gradTo: "to-transparent" },
    purple: { bg: "bg-purple-950/40", border: "border-purple-500/25", text: "text-purple-300", accent: "bg-purple-500", dotBg: "bg-purple-900/60", iconBg: "bg-purple-500/15", iconBorder: "border-purple-400/30", gradFrom: "from-purple-500/20", gradTo: "to-transparent" },
    orange: { bg: "bg-orange-950/40", border: "border-orange-500/25", text: "text-orange-300", accent: "bg-orange-500", dotBg: "bg-orange-900/60", iconBg: "bg-orange-500/15", iconBorder: "border-orange-400/30", gradFrom: "from-orange-500/20", gradTo: "to-transparent" },
    slate: { bg: "bg-slate-900/50", border: "border-slate-600/25", text: "text-slate-300", accent: "bg-slate-500", dotBg: "bg-slate-800/60", iconBg: "bg-slate-500/15", iconBorder: "border-slate-400/30", gradFrom: "from-slate-500/20", gradTo: "to-transparent" },
    red: { bg: "bg-red-950/40", border: "border-red-500/25", text: "text-red-300", accent: "bg-red-500", dotBg: "bg-red-900/60", iconBg: "bg-red-500/15", iconBorder: "border-red-400/30", gradFrom: "from-red-500/20", gradTo: "to-transparent" },
    emerald: { bg: "bg-emerald-950/40", border: "border-emerald-500/25", text: "text-emerald-300", accent: "bg-emerald-500", dotBg: "bg-emerald-900/60", iconBg: "bg-emerald-500/15", iconBorder: "border-emerald-400/30", gradFrom: "from-emerald-500/20", gradTo: "to-transparent" },
    green: { bg: "bg-green-950/40", border: "border-green-500/25", text: "text-green-300", accent: "bg-green-500", dotBg: "bg-green-900/60", iconBg: "bg-green-500/15", iconBorder: "border-green-400/30", gradFrom: "from-green-500/20", gradTo: "to-transparent" },
    teal: { bg: "bg-teal-950/40", border: "border-teal-500/25", text: "text-teal-300", accent: "bg-teal-500", dotBg: "bg-teal-900/60", iconBg: "bg-teal-500/15", iconBorder: "border-teal-400/30", gradFrom: "from-teal-500/20", gradTo: "to-transparent" },
    pink: { bg: "bg-pink-950/40", border: "border-pink-500/25", text: "text-pink-300", accent: "bg-pink-500", dotBg: "bg-pink-900/60", iconBg: "bg-pink-500/15", iconBorder: "border-pink-400/30", gradFrom: "from-pink-500/20", gradTo: "to-transparent" },
    amber: { bg: "bg-amber-950/40", border: "border-amber-500/25", text: "text-amber-300", accent: "bg-amber-500", dotBg: "bg-amber-900/60", iconBg: "bg-amber-500/15", iconBorder: "border-amber-400/30", gradFrom: "from-amber-500/20", gradTo: "to-transparent" },
    rose: { bg: "bg-rose-950/40", border: "border-rose-500/25", text: "text-rose-300", accent: "bg-rose-500", dotBg: "bg-rose-900/60", iconBg: "bg-rose-500/15", iconBorder: "border-rose-400/30", gradFrom: "from-rose-500/20", gradTo: "to-transparent" },
    violet: { bg: "bg-violet-950/40", border: "border-violet-500/25", text: "text-violet-300", accent: "bg-violet-500", dotBg: "bg-violet-900/60", iconBg: "bg-violet-500/15", iconBorder: "border-violet-400/30", gradFrom: "from-violet-500/20", gradTo: "to-transparent" },
    cyan: { bg: "bg-cyan-950/40", border: "border-cyan-500/25", text: "text-cyan-300", accent: "bg-cyan-500", dotBg: "bg-cyan-900/60", iconBg: "bg-cyan-500/15", iconBorder: "border-cyan-400/30", gradFrom: "from-cyan-500/20", gradTo: "to-transparent" },
};
const getC = (c: string) => colorMap[c] || colorMap.slate;

// ─── Code block with copy ──────────────────────────────────
const CodeBlock = ({ code, language }: { code: string; language: string }) => {
    const [copied, setCopied] = useState(false);
    return (
        <div className="relative bg-slate-950/80 rounded-lg border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900/60 border-b border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono">{language}</span>
                <button
                    onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                    className="text-[10px] text-slate-500 hover:text-slate-300 font-mono transition-colors"
                >
                    {copied ? "Copied!" : "Copy"}
                </button>
            </div>
            <pre className="p-3 overflow-x-auto max-h-[500px]">
                <code className="text-[10px] text-emerald-300 font-mono leading-relaxed whitespace-pre">{code}</code>
            </pre>
        </div>
    );
};

// ═══════════════════════════════════════════════════════════
// ARCHITECTURE DIAGRAM COMPONENTS
// Renders each pipeline pattern as a spatial architecture
// diagram similar to Azure/AWS reference architectures
// ═══════════════════════════════════════════════════════════

// ─── Architecture Node ─────────────────────────────────────
// Large box with centered icon, technology name, and description
// Styled to look like cloud architecture diagram components
const ArchNode = ({ step, index }: { step: PipelinePatternStep; index: number }) => {
    const c = getC(step.color);
    return (
        <div className={cn(
            "relative flex flex-col items-center text-center p-4 rounded-2xl border backdrop-blur-sm",
            "transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-black/20",
            c.bg, c.border
        )}>
            {/* Step number badge */}
            <div className="absolute -top-2.5 -left-2.5 z-10">
                <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-slate-900",
                    c.accent, "text-white"
                )}>
                    {index + 1}
                </div>
            </div>

            {/* Large Icon */}
            <div className={cn(
                "w-14 h-14 rounded-xl border-2 flex items-center justify-center mb-3",
                "bg-gradient-to-br", c.gradFrom, c.gradTo, c.iconBorder
            )}>
                {step.icon ? (
                    <ToolIcon name={step.icon} className={cn("w-7 h-7", c.text)} />
                ) : (
                    <ToolIcon name="Box" className={cn("w-7 h-7", c.text)} />
                )}
            </div>

            {/* Technology name — prominent */}
            {step.technology && (
                <p className={cn("text-[11px] font-bold mb-0.5", c.text)}>
                    {step.technology}
                </p>
            )}

            {/* Label */}
            <p className="text-[10px] font-semibold text-slate-300 mb-1.5">
                {step.label}
            </p>

            {/* Description */}
            {step.description && (
                <p className="text-[9px] text-slate-500 leading-relaxed line-clamp-3">
                    {step.description}
                </p>
            )}
        </div>
    );
};

// ─── Horizontal Arrow ──────────────────────────────────────
// Arrow pointing right between nodes in the same row
const HArrow = () => (
    <div className="flex items-center justify-center px-0.5 min-w-[28px]">
        <div className="flex items-center">
            <div className="w-3 md:w-5 h-[2px] bg-gradient-to-r from-slate-600 to-slate-500" />
            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-slate-500" />
        </div>
    </div>
);

// ─── Vertical Down Arrow ───────────────────────────────────
// Curved connector from end of one row to start of next row
const RowConnector = () => (
    <div className="flex justify-center py-2">
        <div className="flex flex-col items-center">
            <div className="w-[2px] h-5 bg-gradient-to-b from-slate-500 to-slate-600" />
            <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-slate-600" />
        </div>
    </div>
);

// ─── Architecture Flow Diagram ─────────────────────────────
// Renders nodes in a horizontal grid with arrows.
// 3 nodes per row on desktop, wrapping with vertical connectors.
const ArchFlowDiagram = ({ pattern }: { pattern: PipelinePattern }) => {
    const COLS = 3; // nodes per row
    const rows: PipelinePatternStep[][] = [];

    for (let i = 0; i < pattern.steps.length; i += COLS) {
        rows.push(pattern.steps.slice(i, i + COLS));
    }

    return (
        <div className="space-y-0">
            {rows.map((row, rowIdx) => (
                <div key={rowIdx}>
                    {/* Row of nodes with horizontal arrows */}
                    <div className="flex items-stretch justify-center">
                        {row.map((step, colIdx) => {
                            const globalIdx = rowIdx * COLS + colIdx;
                            const isLastInRow = colIdx === row.length - 1;
                            return (
                                <div key={globalIdx} className="flex items-stretch">
                                    <div className="w-[140px] md:w-[180px] lg:w-[200px]">
                                        <ArchNode step={step} index={globalIdx} />
                                    </div>
                                    {!isLastInRow && <HArrow />}
                                </div>
                            );
                        })}
                    </div>

                    {/* Vertical connector to next row */}
                    {rowIdx < rows.length - 1 && <RowConnector />}
                </div>
            ))}
        </div>
    );
};


// ─── Full Architecture Diagram Card ────────────────────────
// Wraps the flow diagram with header, tooling info, and code
const ArchitectureDiagram = ({ pattern, index }: { pattern: PipelinePattern; index: number }) => {
    const c = getC(pattern.color);
    const [showCode, setShowCode] = useState(false);

    return (
        <motion.div {...fadeUp(index * 0.05)}>
            <div className="glass-panel p-0 overflow-hidden border border-slate-800 hover:border-slate-700 transition-colors">
                {/* Header — full width, prominent */}
                <div className={cn(
                    "p-6 md:p-8 border-b border-slate-800",
                    "bg-gradient-to-r", c.gradFrom, "to-transparent"
                )}>
                    <div className="flex items-start gap-4 mb-4">
                        <div className={cn(
                            "p-3.5 rounded-2xl border-2 flex-shrink-0",
                            c.iconBg, c.iconBorder
                        )}>
                            <ToolIcon name={pattern.icon} className={cn("w-8 h-8", c.text)} />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                                <h3 className={cn("font-extrabold text-xl md:text-2xl", c.text)}>
                                    {pattern.title}
                                </h3>
                            </div>
                            <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase mb-3">
                                {pattern.subtitle}
                            </p>
                            <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">
                                {pattern.description}
                            </p>
                        </div>
                    </div>

                    {/* Technologies used */}
                    <div className="flex flex-wrap gap-2 mt-2">
                        {pattern.tools.map((tool) => (
                            <span key={tool} className={cn(
                                "text-[10px] font-medium px-2.5 py-1 rounded-lg border font-mono",
                                "bg-slate-900/60 border-slate-700 text-slate-300"
                            )}>
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Architecture Flow Diagram */}
                <div className="p-6 md:p-8 bg-slate-950/30 overflow-x-auto">
                    <div className="flex items-center gap-2 mb-6">
                        <ToolIcon name="GitFork" className="w-4 h-4 text-slate-500" />
                        <h4 className="text-[10px] font-bold text-slate-500 font-mono tracking-[0.15em]">
                            ARCHITECTURE FLOW
                        </h4>
                    </div>

                    <div className="min-w-[500px]">
                        <ArchFlowDiagram pattern={pattern} />
                    </div>
                </div>

                {/* Code toggle */}
                <div className="border-t border-slate-800">
                    <button
                        onClick={() => setShowCode(!showCode)}
                        className="w-full px-6 md:px-8 py-4 flex items-center justify-between text-left hover:bg-slate-900/40 transition-colors group"
                    >
                        <div className="flex items-center gap-2">
                            <ToolIcon name="Code2" className="w-4 h-4 text-slate-500 group-hover:text-slate-400 transition-colors" />
                            <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider group-hover:text-slate-400 transition-colors">
                                {showCode ? "HIDE IMPLEMENTATION CODE" : "VIEW IMPLEMENTATION CODE"}
                            </span>
                        </div>
                        <ToolIcon
                            name={showCode ? "ChevronUp" : "ChevronDown"}
                            className="w-4 h-4 text-slate-500 group-hover:text-slate-400 transition-colors"
                        />
                    </button>
                    <AnimatePresence>
                        {showCode && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <div className="px-6 md:px-8 pb-6 md:pb-8">
                                    <CodeBlock code={pattern.codeSnippet} language={pattern.codeLanguage} />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};


// ═══════════════════════════════════════════════════════════
// LAYER DEEP DIVE COMPONENTS
// ═══════════════════════════════════════════════════════════

const LayerCard = ({ layer, index }: { layer: PipelineLayer; index: number }) => {
    const c = getC(layer.color);
    const [showCode, setShowCode] = useState(false);

    return (
        <motion.div {...fadeUp(index * 0.05)}>
            <div className={cn("glass-panel p-0 overflow-hidden border", c.border)}>
                {/* Header */}
                <div className={cn("p-5 border-b border-slate-800", c.bg)}>
                    <div className="flex items-center gap-3 mb-2">
                        <div className={cn(
                            "w-8 h-8 rounded-lg border flex items-center justify-center font-bold text-sm",
                            c.border, c.text
                        )}>
                            {index + 1}
                        </div>
                        <div>
                            <h3 className={cn("font-bold text-base", c.text)}>{layer.title}</h3>
                            <p className="text-[9px] text-slate-500 font-mono">{layer.subtitle}</p>
                        </div>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{layer.description}</p>
                </div>

                <div className="p-5 space-y-5">
                    {/* Tools */}
                    <div>
                        <h4 className="text-[10px] font-bold text-slate-500 font-mono tracking-wider mb-2">TOOLS</h4>
                        <div className="space-y-2">
                            {layer.tools.map((tool) => {
                                const linkedTool = tool.slug ? TOOLS.find((t) => t.slug === tool.slug) : null;
                                const inner = (
                                    <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-800 hover:border-slate-700 transition-colors">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className={cn("font-bold text-xs", c.text)}>{tool.name}</span>
                                            {linkedTool && (
                                                <span className="text-[8px] bg-slate-800 border border-slate-700 text-slate-400 px-1.5 py-0.5 rounded font-mono">
                                                    VIEW →
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[10px] text-slate-400 leading-relaxed">{tool.description}</p>
                                        <p className="text-[9px] text-slate-500 mt-1 font-mono">When: {tool.whenToUse}</p>
                                    </div>
                                );
                                return linkedTool ? (
                                    <Link key={tool.name} href={`/tools/${linkedTool.slug}`} className="block">{inner}</Link>
                                ) : (
                                    <div key={tool.name}>{inner}</div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Concepts */}
                    <div>
                        <h4 className="text-[10px] font-bold text-slate-500 font-mono tracking-wider mb-2">KEY CONCEPTS</h4>
                        <div className="grid grid-cols-1 gap-2">
                            {layer.concepts.map((concept) => (
                                <div key={concept.term} className="bg-slate-900/40 rounded-lg p-3 border border-slate-800">
                                    <span className={cn("font-bold text-[11px]", c.text)}>{concept.term}</span>
                                    <p className="text-[10px] text-slate-400 leading-relaxed mt-0.5">{concept.explanation}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Best Practices */}
                    <div>
                        <h4 className="text-[10px] font-bold text-slate-500 font-mono tracking-wider mb-2">BEST PRACTICES</h4>
                        <ul className="space-y-1.5">
                            {layer.bestPractices.map((bp, i) => (
                                <li key={i} className="flex items-start gap-2 text-[10px] text-slate-400">
                                    <span className={cn("mt-0.5 w-1.5 h-1.5 rounded-full shrink-0", c.accent)} />
                                    <span>{bp}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Code toggle */}
                <div className="border-t border-slate-800">
                    <button
                        onClick={() => setShowCode(!showCode)}
                        className="w-full px-5 py-3 flex items-center justify-between text-left hover:bg-slate-900/40 transition-colors"
                    >
                        <span className="text-[10px] font-bold text-slate-500 font-mono tracking-wider">
                            {showCode ? "HIDE CODE EXAMPLE" : "VIEW CODE EXAMPLE"}
                        </span>
                        <ToolIcon
                            name={showCode ? "ChevronUp" : "ChevronDown"}
                            className="w-3.5 h-3.5 text-slate-500"
                        />
                    </button>
                    <AnimatePresence>
                        {showCode && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <div className="px-5 pb-5">
                                    <CodeBlock code={layer.codeSnippet} language={layer.codeLanguage} />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};


// ═══════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════

export const PipelineExplorer = () => {
    return (
        <div className="space-y-24">
            {/* ═══ SECTION 1: Production Pipeline Architectures ═══ */}
            <section>
                <motion.div {...fadeUp(0)} className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-3">
                        Production Pipeline Architectures
                    </h2>
                    <p className="text-sm text-slate-500 max-w-3xl mx-auto leading-relaxed">
                        Real-world data engineering architectures. Each diagram shows the complete data flow,
                        the technology at every stage, and what it does.
                    </p>
                </motion.div>

                <div className="space-y-10 max-w-5xl mx-auto">
                    {PIPELINE_PATTERNS.map((pattern, i) => (
                        <ArchitectureDiagram key={pattern.id} pattern={pattern} index={i} />
                    ))}
                </div>
            </section>

            {/* ═══ SECTION 2: Pipeline Layers Deep Dive ═══ */}
            <section>
                <motion.div {...fadeUp(0)} className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-3">
                        Pipeline Layers Deep Dive
                    </h2>
                    <p className="text-sm text-slate-500 max-w-3xl mx-auto leading-relaxed">
                        Every data pipeline consists of these 7 layers. Each covers the tools,
                        concepts, best practices, and code examples.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
                    {PIPELINE_LAYERS.map((layer, i) => (
                        <LayerCard key={layer.id} layer={layer} index={i} />
                    ))}
                </div>
            </section>
        </div>
    );
};
