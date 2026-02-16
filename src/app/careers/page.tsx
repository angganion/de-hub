"use client";

import { useState } from "react";
import { CAREER_LEVELS, SPECIALIZATIONS } from "@/lib/constants/careers";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    TrendingUp, Briefcase, DollarSign, ChevronDown, ChevronUp,
    Waves, Cloud, BarChart3, Bot, Layers, Sparkles, Clock, MapPin
} from "lucide-react";

const SPEC_ICONS: Record<string, any> = {
    Waves, Cloud, BarChart3, Bot, Layers,
};

const LEVEL_COLORS: Record<string, string> = {
    green: "border-green-500/30 bg-green-500/5",
    blue: "border-blue-500/30 bg-blue-500/5",
    violet: "border-violet-500/30 bg-violet-500/5",
    amber: "border-amber-500/30 bg-amber-500/5",
};

const LEVEL_ACCENT: Record<string, string> = {
    green: "text-green-400",
    blue: "text-blue-400",
    violet: "text-violet-400",
    amber: "text-amber-400",
};

export default function CareersPage() {
    const [expandedLevel, setExpandedLevel] = useState<string | null>("junior");
    const [expandedSpec, setExpandedSpec] = useState<string | null>(null);

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Career Path Explorer"
                subtitle="Navigate the data engineering career ladder — from junior roles to Staff+ positions, with 2026 salary data and specialization tracks."
                gradient="from-emerald-400 to-teal-600"
            />

            {/* Career Ladder */}
            <div className="max-w-5xl mx-auto mb-16">
                <div className="flex items-center gap-2 mb-6">
                    <TrendingUp className="w-5 h-5 text-slate-400" />
                    <h2 className="text-lg font-bold text-slate-100">Career Ladder</h2>
                </div>

                <div className="relative">
                    {/* Vertical connector line */}
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-green-500/50 via-blue-500/50 via-violet-500/50 to-amber-500/50 hidden md:block" />

                    <div className="space-y-4">
                        {CAREER_LEVELS.map((level, idx) => {
                            const isExpanded = expandedLevel === level.id;
                            return (
                                <motion.div
                                    key={level.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <GlassPanel className={cn("p-0 overflow-hidden", LEVEL_COLORS[level.color])}>
                                        <button
                                            onClick={() => setExpandedLevel(isExpanded ? null : level.id)}
                                            className="w-full text-left p-6 hover:bg-white/[0.02] transition-colors"
                                        >
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex flex-wrap items-center gap-3 mb-1">
                                                        <h3 className={cn("text-base font-bold", LEVEL_ACCENT[level.color])}>
                                                            {level.title}
                                                        </h3>
                                                        <span className="text-[10px] font-mono text-slate-500 bg-slate-800 px-2 py-0.5 rounded">
                                                            {level.yearsExperience}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-4 mb-2">
                                                        <span className="flex items-center gap-1 text-sm text-emerald-400 font-bold">
                                                            <DollarSign className="w-4 h-4" />
                                                            {level.salaryRange}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-slate-400">{level.description}</p>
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
                                                    <div className="border-t border-slate-800 p-6 grid md:grid-cols-3 gap-6">
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                                <Briefcase className="w-3.5 h-3.5" /> Responsibilities
                                                            </h4>
                                                            <ul className="space-y-1.5">
                                                                {level.responsibilities.map((r, i) => (
                                                                    <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                                                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-600 flex-shrink-0" />
                                                                        {r}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
                                                                Key Skills
                                                            </h4>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {level.keySkills.map(s => (
                                                                    <span key={s} className="text-[10px] text-slate-300 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                                                                        {s}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
                                                                Typical Tools
                                                            </h4>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {level.tools.map(t => (
                                                                    <span key={t} className="text-[10px] text-cyan-300/70 bg-cyan-900/20 px-2 py-1 rounded border border-cyan-800/30">
                                                                        {t}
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
                    </div>
                </div>
            </div>

            {/* Specializations */}
            <div className="max-w-5xl mx-auto mb-16">
                <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-slate-400" />
                    <h2 className="text-lg font-bold text-slate-100">2026 Specialization Tracks</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {SPECIALIZATIONS.map((spec, idx) => {
                        const SpecIcon = SPEC_ICONS[spec.icon] || Layers;
                        const isExpanded = expandedSpec === spec.id;
                        return (
                            <motion.div
                                key={spec.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.08 }}
                                className={cn(isExpanded && "md:col-span-2 lg:col-span-3")}
                            >
                                <GlassPanel className="p-0 overflow-hidden h-full border-slate-800 hover:border-slate-700 transition-colors">
                                    <button
                                        onClick={() => setExpandedSpec(isExpanded ? null : spec.id)}
                                        className="w-full text-left p-5"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700">
                                                <SpecIcon className="w-5 h-5 text-teal-400" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-sm font-bold text-slate-100 mb-1">{spec.title}</h3>
                                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-900/20 px-2 py-0.5 rounded">
                                                        {spec.salaryPremium} salary
                                                    </span>
                                                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded",
                                                        spec.demandLevel === "Very High" ? "text-red-400 bg-red-900/20" :
                                                            spec.demandLevel === "High" ? "text-orange-400 bg-orange-900/20" :
                                                                "text-yellow-400 bg-yellow-900/20"
                                                    )}>
                                                        {spec.demandLevel} Demand
                                                    </span>
                                                </div>
                                                <p className="text-[11px] text-slate-400 leading-relaxed">{spec.description}</p>
                                            </div>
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
                                                <div className="border-t border-slate-800 p-5 grid md:grid-cols-2 gap-6">
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Key Tools</h4>
                                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                                            {spec.keyTools.map(t => (
                                                                <span key={t} className="text-[10px] text-cyan-300 bg-cyan-900/20 px-2 py-1 rounded border border-cyan-800/30">
                                                                    {t}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                            <Clock className="w-3.5 h-3.5" /> A Day in the Life
                                                        </h4>
                                                        <ul className="space-y-1.5">
                                                            {spec.dayInLife.map((d, i) => (
                                                                <li key={i} className="text-[11px] text-slate-400 flex items-start gap-1.5">
                                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-teal-500 flex-shrink-0" />
                                                                    {d}
                                                                </li>
                                                            ))}
                                                        </ul>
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

            {/* Salary Highlights */}
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-2 mb-6">
                    <MapPin className="w-5 h-5 text-slate-400" />
                    <h2 className="text-lg font-bold text-slate-100">2026 Salary by Region (USD)</h2>
                </div>
                <GlassPanel>
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="text-slate-400 border-b border-slate-800">
                                    <th className="text-left py-3 px-4 font-mono">Region</th>
                                    <th className="text-center py-3 px-4 font-mono">Junior</th>
                                    <th className="text-center py-3 px-4 font-mono">Mid</th>
                                    <th className="text-center py-3 px-4 font-mono">Senior</th>
                                    <th className="text-center py-3 px-4 font-mono">Staff+</th>
                                </tr>
                            </thead>
                            <tbody className="text-slate-300">
                                {[
                                    { region: "🇺🇸 US (Avg)", junior: "$90K", mid: "$125K", senior: "$165K", staff: "$210K+" },
                                    { region: "🇺🇸 SF Bay Area", junior: "$110K", mid: "$148K", senior: "$186K", staff: "$250K+" },
                                    { region: "🇺🇸 New York", junior: "$100K", mid: "$135K", senior: "$170K", staff: "$230K+" },
                                    { region: "🇬🇧 London", junior: "£55K", mid: "£75K", senior: "£100K", staff: "£130K+" },
                                    { region: "🇩🇪 Berlin", junior: "€50K", mid: "€70K", senior: "€90K", staff: "€115K+" },
                                    { region: "🇸🇬 Singapore", junior: "S$75K", mid: "S$100K", senior: "S$140K", staff: "S$180K+" },
                                    { region: "🌐 Remote (US Co.)", junior: "$80K", mid: "$115K", senior: "$150K", staff: "$190K+" },
                                ].map(r => (
                                    <tr key={r.region} className="border-b border-slate-800/50 hover:bg-slate-800/20">
                                        <td className="py-3 px-4 font-medium">{r.region}</td>
                                        <td className="py-3 px-4 text-center text-green-400">{r.junior}</td>
                                        <td className="py-3 px-4 text-center text-blue-400">{r.mid}</td>
                                        <td className="py-3 px-4 text-center text-violet-400">{r.senior}</td>
                                        <td className="py-3 px-4 text-center text-amber-400">{r.staff}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-[10px] text-slate-600 font-mono mt-4 px-4">
                        Source: Glassdoor, Levels.fyi, Built In, Motion Recruitment — 2025-2026 data. Includes base + bonus. Equity not included.
                    </p>
                </GlassPanel>
            </div>
        </div>
    );
}
