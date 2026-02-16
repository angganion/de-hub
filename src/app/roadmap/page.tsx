"use client";

import { ROADMAP } from "@/lib/constants/roadmap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRight, Clock, Award, ExternalLink } from "lucide-react";

export default function RoadmapPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Learning Roadmap"
                subtitle="A step-by-step guide to becoming a professional Data Engineer in 2024."
                gradient="from-purple-400 to-pink-600"
            />

            <div className="max-w-4xl mx-auto relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 via-pink-500/50 to-transparent -translate-x-1/2 z-0 hidden md:block" />

                <div className="space-y-24">
                    {ROADMAP.map((phase, phaseIdx) => (
                        <div key={phaseIdx} className="relative z-10">
                            {/* Phase Header */}
                            <div className="flex flex-col md:items-center mb-8">
                                <div className="bg-slate-900 border border-pink-500/50 text-pink-300 text-[10px] font-bold px-4 py-1 rounded-full mb-4 shadow-lg shadow-pink-500/10">
                                    PHASE {phaseIdx + 1}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-100 mb-2">{phase.title}</h3>
                                <p className="text-slate-400 text-sm max-w-lg md:text-center">{phase.description}</p>
                            </div>

                            {/* Skills Grid/Timeline */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                                {phase.skills.map((skill, skillIdx) => (
                                    <motion.div
                                        key={skillIdx}
                                        initial={{ opacity: 0, x: skillIdx % 2 === 0 ? -20 : 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: skillIdx * 0.1 }}
                                    >
                                        <GlassPanel className="h-full border-l-4 border-l-slate-700 hover:border-l-pink-500 group">
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className="text-lg font-bold text-slate-100 group-hover:text-pink-400 transition-colors">
                                                    {skill.name}
                                                </h4>
                                                <span className={cn(
                                                    "text-[9px] font-bold px-2 py-0.5 rounded border",
                                                    skill.difficulty === "Easy" ? "border-green-500/50 text-green-400 bg-green-500/10" :
                                                        skill.difficulty === "Medium" ? "border-orange-500/50 text-orange-400 bg-orange-500/10" :
                                                            "border-red-500/50 text-red-400 bg-red-500/10"
                                                )}>
                                                    {skill.difficulty.toUpperCase()}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-400 leading-relaxed mb-6">
                                                {skill.description}
                                            </p>

                                            <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {skill.estimatedTime}
                                                </div>
                                                {skill.resources.length > 0 && (
                                                    <div className="flex items-center gap-1 text-pink-400/80">
                                                        <Award className="w-3 h-3" />
                                                        {skill.resources.length} resources
                                                    </div>
                                                )}
                                            </div>

                                            {skill.resources.length > 0 && (
                                                <div className="mt-4 pt-4 border-t border-slate-800/50 space-y-2">
                                                    {skill.resources.map((res, rIdx) => (
                                                        <a
                                                            key={rIdx}
                                                            href={res.url}
                                                            target="_blank"
                                                            className="flex items-center justify-between text-[10px] text-slate-400 hover:text-slate-100 transition-colors"
                                                        >
                                                            <span>{res.name}</span>
                                                            <ExternalLink className="w-3 h-3" />
                                                        </a>
                                                    ))}
                                                </div>
                                            )}
                                        </GlassPanel>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-32 text-center">
                <div className="glass-panel max-w-2xl mx-auto border-dashed border-slate-700 p-8">
                    <h3 className="text-xl font-bold text-slate-100 mb-2">Ready to start?</h3>
                    <p className="text-sm text-slate-400 mb-6 font-mono">
                        Consistency is key. Pick one skill and spend 30 minutes a day on it.
                    </p>
                    <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-sm font-bold text-white hover:opacity-90 transition-opacity">
                        Download Roadmap PDF
                    </button>
                </div>
            </div>
        </div>
    );
}
