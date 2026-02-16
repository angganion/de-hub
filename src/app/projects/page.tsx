"use client";

import { useState, useMemo } from "react";
import { PROJECT_IDEAS } from "@/lib/constants/projects";
import type { ProjectLevel, ProjectCategory } from "@/lib/constants/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Search, ChevronDown, ChevronUp, Clock, Wrench,
    CheckCircle, Target, Layers
} from "lucide-react";

const LEVEL_COLORS: Record<ProjectLevel, string> = {
    Beginner: "border-green-500/50 text-green-400 bg-green-500/10",
    Intermediate: "border-yellow-500/50 text-yellow-400 bg-yellow-500/10",
    Advanced: "border-red-500/50 text-red-400 bg-red-500/10",
};

export default function ProjectsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeLevel, setActiveLevel] = useState<ProjectLevel | "All">("All");
    const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">("All");
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const levels: (ProjectLevel | "All")[] = ["All", "Beginner", "Intermediate", "Advanced"];
    const categories: (ProjectCategory | "All")[] = useMemo(() => {
        const cats = Array.from(new Set(PROJECT_IDEAS.map(p => p.category))).sort();
        return ["All", ...cats] as (ProjectCategory | "All")[];
    }, []);

    const filteredProjects = useMemo(() => {
        return PROJECT_IDEAS.filter(p => {
            const matchesSearch =
                p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesLevel = activeLevel === "All" || p.level === activeLevel;
            const matchesCat = activeCategory === "All" || p.category === activeCategory;
            return matchesSearch && matchesLevel && matchesCat;
        });
    }, [searchQuery, activeLevel, activeCategory]);

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Project Ideas & Portfolio Builder"
                subtitle={`${PROJECT_IDEAS.length} hands-on project ideas to build your portfolio — from beginner ETL scripts to advanced lakehouse architectures. Each includes step-by-step guidance and tech stack recommendations.`}
                gradient="from-lime-400 to-emerald-600"
            />

            {/* Filters */}
            <div className="max-w-5xl mx-auto mb-8">
                <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search projects or tech (e.g., Kafka, dbt, Iceberg, Airflow)..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-slate-100 focus:outline-none focus:border-slate-500 transition-all shadow-xl"
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex flex-wrap gap-1.5">
                        {levels.map(l => (
                            <button
                                key={l}
                                onClick={() => setActiveLevel(l)}
                                className={cn(
                                    "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                                    activeLevel === l
                                        ? "bg-emerald-900/30 border-emerald-700 text-emerald-300"
                                        : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500"
                                )}
                            >
                                {l === "Beginner" ? "🟢" : l === "Intermediate" ? "🟡" : l === "Advanced" ? "🔴" : "⊕"} {l.toUpperCase()}
                            </button>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {categories.map(c => (
                            <button
                                key={c}
                                onClick={() => setActiveCategory(c)}
                                className={cn(
                                    "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                                    activeCategory === c
                                        ? "bg-slate-800 border-slate-600 text-slate-200"
                                        : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500"
                                )}
                            >
                                {c.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Projects */}
            <div className="max-w-5xl mx-auto space-y-4">
                <p className="text-xs text-slate-600 font-mono text-center mb-4">
                    Showing {filteredProjects.length} of {PROJECT_IDEAS.length} projects
                </p>

                <AnimatePresence mode="popLayout">
                    {filteredProjects.map(project => {
                        const isExpanded = expandedId === project.id;
                        return (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                            >
                                <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                    <button
                                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                                        className="w-full text-left p-5 hover:bg-slate-800/20 transition-colors"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border", LEVEL_COLORS[project.level])}>
                                                        {project.level.toUpperCase()}
                                                    </span>
                                                    <span className="text-[10px] font-mono text-slate-500 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                                                        {project.category}
                                                    </span>
                                                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                                        <Clock className="w-3 h-3" /> {project.estimatedTime}
                                                    </span>
                                                </div>
                                                <h3 className="text-sm font-bold text-slate-100 mb-1">{project.title}</h3>
                                                <p className="text-[11px] text-slate-400">{project.description}</p>
                                                <div className="flex flex-wrap gap-1 mt-2">
                                                    {project.techStack.map(t => (
                                                        <span key={t} className="text-[9px] text-cyan-300/70 bg-cyan-900/20 px-1.5 py-0.5 rounded">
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
                                                className="overflow-hidden"
                                            >
                                                <div className="border-t border-slate-800 p-5 space-y-5">
                                                    {/* Business Context */}
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">Business Context</h4>
                                                        <p className="text-[11px] text-slate-400">{project.businessContext}</p>
                                                    </div>

                                                    <div className="grid md:grid-cols-2 gap-5">
                                                        {/* Steps */}
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                <Layers className="w-3.5 h-3.5" /> Implementation Steps
                                                            </h4>
                                                            <ol className="space-y-1.5">
                                                                {project.steps.map((s, i) => (
                                                                    <li key={i} className="text-[11px] text-slate-400 flex items-start gap-2">
                                                                        <span className="text-[10px] font-mono text-slate-600 mt-0.5 w-4 text-right flex-shrink-0">{i + 1}.</span>
                                                                        {s}
                                                                    </li>
                                                                ))}
                                                            </ol>
                                                        </div>

                                                        <div className="space-y-5">
                                                            {/* Deliverables */}
                                                            <div>
                                                                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Deliverables
                                                                </h4>
                                                                <ul className="space-y-1.5">
                                                                    {project.deliverables.map((d, i) => (
                                                                        <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                                                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-500 flex-shrink-0" />
                                                                            {d}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>

                                                            {/* Skills */}
                                                            <div>
                                                                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                    <Target className="w-3.5 h-3.5 text-violet-400" /> Skills Demonstrated
                                                                </h4>
                                                                <div className="flex flex-wrap gap-1.5">
                                                                    {project.skillsDemonstrated.map(s => (
                                                                        <span key={s} className="text-[10px] text-violet-300/70 bg-violet-900/20 px-2 py-1 rounded border border-violet-800/30">
                                                                            {s}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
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
            </div>
        </div>
    );
}
