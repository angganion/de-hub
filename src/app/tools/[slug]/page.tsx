"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { TOOLS } from "@/lib/constants/tools";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ExternalLink,
    CheckCircle2,
    XCircle,
    Code2,
    Lightbulb,
    Layers,
    BookOpen,
    ArrowRight,
} from "lucide-react";

export default function ToolDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const tool = TOOLS.find((t) => t.slug === slug);

    if (!tool) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <p className="text-slate-500 font-mono text-lg">Tool not found.</p>
                <Link
                    href="/tools"
                    className="text-cyan-400 mt-4 inline-block underline"
                >
                    ← Back to Tools
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <div className="mb-8">
                <Link
                    href="/tools"
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-cyan-400 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to All Tools
                </Link>
            </div>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-12"
            >
                <div className="flex flex-col md:flex-row items-start gap-6">
                    <div
                        className={cn(
                            "p-4 rounded-2xl bg-slate-900 border",
                            "border-" + tool.color + "/30"
                        )}
                    >
                        <ToolIcon
                            name={tool.icon}
                            className={cn("w-12 h-12", "text-" + tool.color)}
                        />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-100">
                                {tool.name}
                            </h1>
                            <span className="text-[10px] font-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">
                                {tool.category}
                            </span>
                        </div>
                        <p className="text-lg text-slate-400 mb-4">{tool.tagline}</p>
                        {tool.website && (
                            <a
                                href={tool.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                            >
                                Official Website
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Overview */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <GlassPanel className="border-slate-800">
                            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                <Lightbulb className="w-5 h-5 text-amber-400" />
                                Overview
                            </h2>
                            <p className="text-slate-400 leading-relaxed">
                                {tool.description}
                            </p>
                        </GlassPanel>
                    </motion.div>

                    {/* Key Features */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <GlassPanel className="border-slate-800">
                            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                <Layers className="w-5 h-5 text-cyan-400" />
                                Key Features
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {tool.features.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-2 text-sm text-slate-300"
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </GlassPanel>
                    </motion.div>

                    {/* Use Cases */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.25 }}
                    >
                        <GlassPanel className="border-slate-800">
                            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                <Lightbulb className="w-5 h-5 text-purple-400" />
                                Typical Use Cases
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {tool.useCases.map((uc, idx) => (
                                    <span
                                        key={idx}
                                        className="text-xs bg-purple-500/10 text-purple-300 border border-purple-500/20 px-3 py-1.5 rounded-lg"
                                    >
                                        {uc}
                                    </span>
                                ))}
                            </div>
                        </GlassPanel>
                    </motion.div>

                    {/* Pros & Cons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <GlassPanel className="border-slate-800">
                                <h3 className="text-sm font-bold text-green-400 flex items-center gap-2 mb-4">
                                    <CheckCircle2 className="w-4 h-4" />
                                    Pros
                                </h3>
                                <ul className="space-y-2">
                                    {tool.pros.map((pro, idx) => (
                                        <li
                                            key={idx}
                                            className="text-sm text-slate-400 flex items-start gap-2"
                                        >
                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-green-500 flex-shrink-0" />
                                            {pro}
                                        </li>
                                    ))}
                                </ul>
                            </GlassPanel>

                            <GlassPanel className="border-slate-800">
                                <h3 className="text-sm font-bold text-red-400 flex items-center gap-2 mb-4">
                                    <XCircle className="w-4 h-4" />
                                    Cons
                                </h3>
                                <ul className="space-y-2">
                                    {tool.cons.map((con, idx) => (
                                        <li
                                            key={idx}
                                            className="text-sm text-slate-400 flex items-start gap-2"
                                        >
                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-red-500 flex-shrink-0" />
                                            {con}
                                        </li>
                                    ))}
                                </ul>
                            </GlassPanel>
                        </div>
                    </motion.div>

                    {/* Code Snippet */}
                    {tool.codeSnippet && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.35 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <Code2 className="w-5 h-5 text-emerald-400" />
                                    Code Example
                                </h2>
                                <pre className="bg-slate-950 rounded-xl p-4 overflow-x-auto border border-slate-800">
                                    <code className="text-xs text-emerald-300 font-mono whitespace-pre">
                                        {tool.codeSnippet}
                                    </code>
                                </pre>
                            </GlassPanel>
                        </motion.div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Alternatives */}
                    {tool.alternatives.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h3 className="text-sm font-bold text-slate-100 mb-4">
                                    🔄 Alternatives
                                </h3>
                                <div className="space-y-2">
                                    {tool.alternatives.map((alt, idx) => {
                                        const altTool = TOOLS.find(
                                            (t) =>
                                                t.name.toLowerCase() === alt.toLowerCase() ||
                                                t.name.toLowerCase().includes(alt.toLowerCase())
                                        );
                                        return (
                                            <div
                                                key={idx}
                                                className="text-sm text-slate-400 flex items-center gap-2"
                                            >
                                                <ArrowRight className="w-3 h-3 text-slate-600" />
                                                {altTool ? (
                                                    <Link
                                                        href={`/tools/${altTool.slug}`}
                                                        className="text-cyan-400 hover:text-cyan-300 transition-colors"
                                                    >
                                                        {alt}
                                                    </Link>
                                                ) : (
                                                    alt
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </GlassPanel>
                        </motion.div>
                    )}

                    {/* Learning Resources */}
                    {tool.learningResources.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <BookOpen className="w-4 h-4 text-amber-400" />
                                    Learning Resources
                                </h3>
                                <div className="space-y-3">
                                    {tool.learningResources.map((res, idx) => (
                                        <a
                                            key={idx}
                                            href={res.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between text-sm text-slate-400 hover:text-cyan-400 transition-colors group"
                                        >
                                            <span>{res.title}</span>
                                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    ))}
                                </div>
                            </GlassPanel>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
