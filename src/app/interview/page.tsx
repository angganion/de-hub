"use client";

import { useState, useMemo } from "react";
import { INTERVIEW_QUESTIONS } from "@/lib/constants/interview";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Search, ChevronDown, ChevronUp, Target, Code2,
    AlertTriangle, Users, BookOpen, Sparkles
} from "lucide-react";

type CategoryFilter = "All" | "System Design" | "SQL Coding" | "Scenario-Based" | "Behavioral" | "Conceptual";
type LevelFilter = "All" | "Junior" | "Mid" | "Senior" | "Staff";

const CATEGORY_ICONS: Record<string, any> = {
    "System Design": Target,
    "SQL Coding": Code2,
    "Scenario-Based": AlertTriangle,
    "Behavioral": Users,
    "Conceptual": BookOpen,
};

const DIFFICULTY_COLORS: Record<string, string> = {
    Easy: "border-green-500/50 text-green-400 bg-green-500/10",
    Medium: "border-orange-500/50 text-orange-400 bg-orange-500/10",
    Hard: "border-red-500/50 text-red-400 bg-red-500/10",
};

export default function InterviewPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
    const [activeLevel, setActiveLevel] = useState<LevelFilter>("All");
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const categories: CategoryFilter[] = ["All", "System Design", "SQL Coding", "Scenario-Based", "Behavioral", "Conceptual"];
    const levels: LevelFilter[] = ["All", "Junior", "Mid", "Senior", "Staff"];

    const filteredQuestions = useMemo(() => {
        return INTERVIEW_QUESTIONS.filter(q => {
            const matchesSearch =
                q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesCategory = activeCategory === "All" || q.category === activeCategory;
            const matchesLevel = activeLevel === "All" || q.level === activeLevel;
            return matchesSearch && matchesCategory && matchesLevel;
        });
    }, [searchQuery, activeCategory, activeLevel]);

    const stats = useMemo(() => ({
        total: INTERVIEW_QUESTIONS.length,
        systemDesign: INTERVIEW_QUESTIONS.filter(q => q.category === "System Design").length,
        sql: INTERVIEW_QUESTIONS.filter(q => q.category === "SQL Coding").length,
        scenario: INTERVIEW_QUESTIONS.filter(q => q.category === "Scenario-Based").length,
        behavioral: INTERVIEW_QUESTIONS.filter(q => q.category === "Behavioral").length,
        conceptual: INTERVIEW_QUESTIONS.filter(q => q.category === "Conceptual").length,
    }), []);

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Interview Prep Hub"
                subtitle={`${stats.total} curated questions across system design, SQL, scenarios, behavioral, and core concepts — with detailed sample answers.`}
                gradient="from-cyan-400 to-blue-600"
            />

            {/* Stats Bar */}
            <div className="max-w-5xl mx-auto mb-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {[
                    { label: "System Design", count: stats.systemDesign, icon: Target },
                    { label: "SQL Coding", count: stats.sql, icon: Code2 },
                    { label: "Scenario", count: stats.scenario, icon: AlertTriangle },
                    { label: "Behavioral", count: stats.behavioral, icon: Users },
                    { label: "Conceptual", count: stats.conceptual, icon: BookOpen },
                ].map(s => (
                    <div key={s.label} className="bg-slate-900/50 border border-slate-800 rounded-xl p-3 text-center">
                        <s.icon className="w-4 h-4 text-slate-500 mx-auto mb-1" />
                        <p className="text-lg font-bold text-slate-200">{s.count}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="max-w-5xl mx-auto mb-8">
                <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search questions or tags (e.g., Kafka, CDC, SQL, Leadership)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:border-slate-500 transition-all shadow-xl"
                    />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex flex-wrap gap-1.5">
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
                    <div className="flex flex-wrap gap-1.5">
                        {levels.map(level => (
                            <button
                                key={level}
                                onClick={() => setActiveLevel(level)}
                                className={cn(
                                    "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                                    activeLevel === level
                                        ? "bg-cyan-900/50 border-cyan-700 text-cyan-300"
                                        : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                                )}
                            >
                                {level.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Questions List */}
            <div className="max-w-5xl mx-auto space-y-4">
                <p className="text-xs text-slate-600 font-mono text-center mb-4">
                    Showing {filteredQuestions.length} of {stats.total} questions
                </p>

                <AnimatePresence mode="popLayout">
                    {filteredQuestions.map((q) => {
                        const isExpanded = expandedId === q.id;
                        const CatIcon = CATEGORY_ICONS[q.category] || BookOpen;

                        return (
                            <motion.div
                                key={q.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                    {/* Question Header */}
                                    <button
                                        onClick={() => setExpandedId(isExpanded ? null : q.id)}
                                        className="w-full text-left p-6 hover:bg-slate-800/20 transition-colors"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700 flex-shrink-0">
                                                <CatIcon className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                    <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                                                        {q.category.toUpperCase()}
                                                    </span>
                                                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border", DIFFICULTY_COLORS[q.difficulty])}>
                                                        {q.difficulty.toUpperCase()}
                                                    </span>
                                                    <span className="text-[10px] font-mono text-cyan-400/70 bg-cyan-900/20 px-2 py-0.5 rounded border border-cyan-800/30">
                                                        {q.level}
                                                    </span>
                                                    <span className="text-[10px] text-slate-500 font-mono">
                                                        ⏱ {q.expectedTime}
                                                    </span>
                                                </div>
                                                <h3 className="text-sm font-bold text-slate-100 leading-relaxed">
                                                    {q.question}
                                                </h3>
                                                <div className="flex flex-wrap gap-1 mt-2">
                                                    {q.tags.map(tag => (
                                                        <span key={tag} className="text-[9px] text-slate-400 bg-slate-800/50 px-1.5 py-0.5 rounded">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex-shrink-0">
                                                {isExpanded
                                                    ? <ChevronUp className="w-5 h-5 text-slate-500" />
                                                    : <ChevronDown className="w-5 h-5 text-slate-500" />
                                                }
                                            </div>
                                        </div>
                                    </button>

                                    {/* Expanded Answer */}
                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="border-t border-slate-800 p-6 bg-slate-900/30">
                                                    {/* Sample Answer */}
                                                    <div className="mb-6">
                                                        <div className="flex items-center gap-2 mb-3">
                                                            <Sparkles className="w-4 h-4 text-cyan-400" />
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                                                                Sample Answer
                                                            </h4>
                                                        </div>
                                                        <pre className="text-xs text-slate-300 font-mono leading-relaxed whitespace-pre-wrap bg-slate-950/50 rounded-xl p-5 border border-slate-800 overflow-x-auto">
                                                            {q.sampleAnswer}
                                                        </pre>
                                                    </div>

                                                    {/* Follow-up Questions */}
                                                    {q.followUps.length > 0 && (
                                                        <div className="mb-4">
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
                                                                Common Follow-ups
                                                            </h4>
                                                            <ul className="space-y-2">
                                                                {q.followUps.map((f, i) => (
                                                                    <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                                                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-500 flex-shrink-0" />
                                                                        {f}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}

                                                    {/* Source */}
                                                    {q.source && (
                                                        <p className="text-[10px] text-slate-600 font-mono mt-4">
                                                            Source: {q.source}
                                                        </p>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </GlassPanel>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {filteredQuestions.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-500 font-mono">No questions found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
