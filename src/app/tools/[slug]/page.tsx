"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { TOOLS } from "@/lib/constants/tools";
import { ToolIcon } from "@/components/ui/ToolIcon";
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
    Terminal,
    Shield,
    MessageCircleQuestion,
    ChevronDown,
    ChevronUp,
    Workflow,
    Star,
    GraduationCap,
    Briefcase,
} from "lucide-react";

export default function ToolDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const tool = TOOLS.find((t) => t.slug === slug);
    const [expandedQ, setExpandedQ] = useState<number | null>(null);

    if (!tool) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <p className="text-slate-500 font-mono text-lg">Tool not found.</p>
                <Link
                    href="/tools"
                    className="text-slate-400 mt-4 inline-block underline"
                >
                    ← Back to Tools
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-7xl">
            {/* Breadcrumb */}
            <div className="mb-8">
                <Link
                    href="/tools"
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-200 transition-colors"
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
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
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
                                className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors"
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
                                <Lightbulb className="w-5 h-5 text-slate-500" />
                                Overview
                            </h2>
                            <p className="text-slate-400 leading-relaxed">
                                {tool.description}
                            </p>
                        </GlassPanel>
                    </motion.div>

                    {/* Architecture */}
                    {tool.architecture && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <Workflow className="w-5 h-5 text-slate-500" />
                                    Architecture — How It Works
                                </h2>
                                <p className="text-slate-400 leading-relaxed text-sm">
                                    {tool.architecture}
                                </p>
                            </GlassPanel>
                        </motion.div>
                    )}

                    {/* Key Features */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <GlassPanel className="border-slate-800">
                            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                <Layers className="w-5 h-5 text-slate-500" />
                                Key Features
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {tool.features.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-2 text-sm text-slate-300"
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-500 flex-shrink-0 mt-1.5" />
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
                                <Briefcase className="w-5 h-5 text-slate-500" />
                                Typical Use Cases
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {tool.useCases.map((uc, idx) => (
                                    <span
                                        key={idx}
                                        className="text-xs bg-slate-800 text-slate-300 border border-slate-700 px-3 py-1.5 rounded-lg"
                                    >
                                        {uc}
                                    </span>
                                ))}
                            </div>
                        </GlassPanel>
                    </motion.div>

                    {/* Key Concepts */}
                    {tool.keyConcepts && tool.keyConcepts.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.27 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <GraduationCap className="w-5 h-5 text-slate-500" />
                                    Key Concepts
                                </h2>
                                <div className="space-y-4">
                                    {tool.keyConcepts.map((concept, idx) => (
                                        <div key={idx} className="border-l-2 border-slate-700 pl-4">
                                            <h4 className="text-sm font-semibold text-slate-300 mb-1">{concept.term}</h4>
                                            <p className="text-xs text-slate-400 leading-relaxed">{concept.explanation}</p>
                                        </div>
                                    ))}
                                </div>
                            </GlassPanel>
                        </motion.div>
                    )}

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

                    {/* Best Practices */}
                    {tool.bestPractices && tool.bestPractices.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.32 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <Star className="w-5 h-5 text-slate-500" />
                                    Best Practices
                                </h2>
                                <ul className="space-y-2">
                                    {tool.bestPractices.map((bp, idx) => (
                                        <li key={idx} className="text-sm text-slate-400 flex items-start gap-2">
                                            <span className="text-slate-500 flex-shrink-0 mt-0.5">▸</span>
                                            {bp}
                                        </li>
                                    ))}
                                </ul>
                            </GlassPanel>
                        </motion.div>
                    )}

                    {/* Code Snippet */}
                    {tool.codeSnippet && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.35 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <Code2 className="w-5 h-5 text-slate-500" />
                                    Code Example
                                </h2>
                                <pre className="bg-slate-950 rounded-xl p-4 overflow-x-auto border border-slate-800 max-w-[calc(100vw-3rem)]">
                                    <code className="text-xs text-slate-300 font-mono whitespace-pre">
                                        {tool.codeSnippet}
                                    </code>
                                </pre>
                            </GlassPanel>
                        </motion.div>
                    )}

                    {/* Key Commands */}
                    {tool.keyCommands && tool.keyCommands.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.37 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <Terminal className="w-5 h-5 text-slate-500" />
                                    Key Commands
                                </h2>
                                <div className="space-y-3">
                                    {tool.keyCommands.map((cmd, idx) => (
                                        <div key={idx} className="bg-slate-950 rounded-lg p-3 border border-slate-800">
                                            <code className="text-xs text-slate-300 font-mono block mb-1">{cmd.command}</code>
                                            <p className="text-xs text-slate-500">{cmd.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </GlassPanel>
                        </motion.div>
                    )}

                    {/* Real World Example */}
                    {tool.realWorldExample && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.39 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                                    <Briefcase className="w-5 h-5 text-slate-500" />
                                    Real-World Example
                                </h2>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {tool.realWorldExample}
                                </p>
                            </GlassPanel>
                        </motion.div>
                    )}

                    {/* Interview Questions */}
                    {tool.interviewQuestions && tool.interviewQuestions.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <GlassPanel className="border-slate-800">
                                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-6">
                                    <MessageCircleQuestion className="w-5 h-5 text-slate-500" />
                                    Interview Questions
                                </h2>
                                <div className="space-y-3">
                                    {tool.interviewQuestions.map((qa, idx) => (
                                        <div key={idx} className="border border-slate-800 rounded-xl overflow-hidden">
                                            <button
                                                onClick={() => setExpandedQ(expandedQ === idx ? null : idx)}
                                                className="w-full text-left px-4 py-3 flex items-start justify-between gap-3 hover:bg-slate-800/50 transition-colors"
                                            >
                                                <span className="text-sm text-slate-200 font-medium">
                                                    <span className="text-slate-400 mr-2">Q{idx + 1}.</span>
                                                    {qa.question}
                                                </span>
                                                {expandedQ === idx ? (
                                                    <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                                                ) : (
                                                    <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                                                )}
                                            </button>
                                            {expandedQ === idx && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    className="px-4 pb-4 border-t border-slate-800"
                                                >
                                                    <p className="text-xs text-slate-400 leading-relaxed pt-3">
                                                        <span className="text-emerald-400 font-semibold">A: </span>
                                                        {qa.answer}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </div>
                                    ))}
                                </div>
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
                                    Alternatives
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
                                                        className="text-slate-300 hover:text-white transition-colors"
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
                                    <BookOpen className="w-4 h-4 text-slate-500" />
                                    Learning Resources
                                </h3>
                                <div className="space-y-3">
                                    {tool.learningResources.map((res, idx) => (
                                        <a
                                            key={idx}
                                            href={res.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between text-sm text-slate-400 hover:text-slate-200 transition-colors group"
                                        >
                                            <span>{res.title}</span>
                                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    ))}
                                </div>
                            </GlassPanel>
                        </motion.div>
                    )}

                    {/* Quick Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <GlassPanel className="border-slate-800">
                            <h3 className="text-sm font-bold text-slate-100 mb-4">
                                Content Summary
                            </h3>
                            <div className="space-y-2 text-xs text-slate-500">
                                <div className="flex justify-between">
                                    <span>Features</span>
                                    <span className="text-slate-300">{tool.features.length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Use Cases</span>
                                    <span className="text-slate-300">{tool.useCases.length}</span>
                                </div>
                                {tool.keyCommands && (
                                    <div className="flex justify-between">
                                        <span>Key Commands</span>
                                        <span className="text-slate-300">{tool.keyCommands.length}</span>
                                    </div>
                                )}
                                {tool.interviewQuestions && (
                                    <div className="flex justify-between">
                                        <span>Interview Q&A</span>
                                        <span className="text-slate-300">{tool.interviewQuestions.length}</span>
                                    </div>
                                )}
                                {tool.keyConcepts && (
                                    <div className="flex justify-between">
                                        <span>Key Concepts</span>
                                        <span className="text-slate-300">{tool.keyConcepts.length}</span>
                                    </div>
                                )}
                                {tool.bestPractices && (
                                    <div className="flex justify-between">
                                        <span>Best Practices</span>
                                        <span className="text-slate-300">{tool.bestPractices.length}</span>
                                    </div>
                                )}
                            </div>
                        </GlassPanel>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

